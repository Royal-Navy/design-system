#!/usr/bin/env bash
# Runs one e2e shard with its output going to the job log through a pipe, as in the real workflow.
# Dumps state if Playwright, or anything that inherited its output, is still alive 60s after it should be done.
set -u
SHARD="$1"
OUT=e2e-debug
mkdir -p "$OUT/reports"
export NODE_OPTIONS="${NODE_OPTIONS:-} --report-on-signal --report-signal=SIGUSR2 --report-directory=$PWD/$OUT/reports"
FIFO="$PWD/$OUT/out.fifo"
mkfifo "$FIFO"

tee "$OUT/playwright.log" < "$FIFO" &
TEE=$!
pnpm --prefix packages/react-component-library run test:e2e --shard "$SHARD" > "$FIFO" 2>&1 &
RUNNER=$!

dump() {
  echo "::error::$1 - dumping state"
  {
    echo "== ps forest"; ps -eo pid,ppid,pgid,sid,stat,etimes,comm,args --forest
    echo "== processes holding Playwright's output pipe"
    for fd in /proc/[0-9]*/fd/*; do
      if [ "$(readlink "$fd" 2>/dev/null)" = "$(readlink /proc/$TEE/fd/0 2>/dev/null)" ]; then
        pid=$(echo "$fd" | cut -d/ -f3)
        [ "$pid" = "$TEE" ] && continue
        echo "pid $pid ($(cat /proc/$pid/comm 2>/dev/null)) ppid $(awk '{print $4}' /proc/$pid/stat 2>/dev/null): $(tr '\0' ' ' < /proc/$pid/cmdline 2>/dev/null | cut -c1-300)"
      fi
    done | sort -u
    echo "== listening sockets"; ss -ltnp 2>/dev/null
  } > "$OUT/state.txt" 2>&1
  cat "$OUT/state.txt"
  for pid in $(pgrep -x node); do kill -USR2 "$pid" 2>/dev/null; done
  sleep 5
}

summary_at=""
while kill -0 "$RUNNER" 2>/dev/null; do
  if [ -z "$summary_at" ] && grep -qE '[0-9]+ (passed|failed)' "$OUT/playwright.log"; then
    summary_at=$(date +%s)
  fi
  if [ -n "$summary_at" ] && [ $(( $(date +%s) - summary_at )) -ge 60 ]; then
    dump "Playwright still running 60s after its summary"
    pkill -9 -P "$RUNNER"; kill -9 "$RUNNER"; kill "$TEE"
    exit 1
  fi
  sleep 2
done
wait "$RUNNER"; code=$?
echo "::notice::Playwright exited with $code at $(date -u +%H:%M:%S)"

for _ in $(seq 30); do kill -0 "$TEE" 2>/dev/null || break; sleep 2; done
if kill -0 "$TEE" 2>/dev/null; then
  dump "Playwright exited but its output pipe is still held open 60s later"
  kill "$TEE"
  exit 1
fi
echo "::notice::Output pipe closed cleanly"
exit $code
