#!/usr/bin/env bash
# Runs one e2e shard and, if Playwright has not exited 60s after printing its summary,
# dumps what is still running (process tree, open fds, Node diagnostic reports) and fails.
set -u
SHARD="$1"
OUT=e2e-debug
mkdir -p "$OUT/reports"
export NODE_OPTIONS="${NODE_OPTIONS:-} --report-on-signal --report-signal=SIGUSR2 --report-directory=$PWD/$OUT/reports"

pnpm --prefix packages/react-component-library run test:e2e --shard "$SHARD" > "$OUT/playwright.log" 2>&1 &
RUNNER=$!
tail -f "$OUT/playwright.log" &
TAILER=$!

summary_at=""
while kill -0 "$RUNNER" 2>/dev/null; do
  if [ -z "$summary_at" ] && grep -qE '[0-9]+ (passed|failed)' "$OUT/playwright.log"; then
    summary_at=$(date +%s)
    echo "::notice::Playwright printed its summary at $(date -u +%H:%M:%S)"
  fi
  if [ -n "$summary_at" ] && [ $(( $(date +%s) - summary_at )) -ge 60 ]; then
    echo "::error::Playwright still running 60s after its summary - dumping state"
    {
      echo "== ps forest"; ps -eo pid,ppid,pgid,sid,stat,etimes,cmd --forest
      for pid in $(pgrep -x node; pgrep -f http-server; pgrep -f firefox; pgrep -f playwright) ; do
        echo "== pid $pid: $(tr '\0' ' ' < /proc/$pid/cmdline 2>/dev/null)"
        echo "   wchan: $(cat /proc/$pid/wchan 2>/dev/null)  state: $(grep State /proc/$pid/status 2>/dev/null)"
        ls -l /proc/$pid/fd 2>/dev/null | awk '{print "   ", $9, $10, $11}' | head -40
      done
      echo "== listening sockets"; ss -ltnp 2>/dev/null
      echo "== established to 6006"; ss -tnp 2>/dev/null | grep 6006
    } > "$OUT/state.txt" 2>&1
    cat "$OUT/state.txt"
    for pid in $(pgrep -x node); do kill -USR2 "$pid" 2>/dev/null; done
    sleep 5
    ls -l "$OUT/reports"
    kill -9 "$TAILER" 2>/dev/null
    pkill -9 -P "$RUNNER" 2>/dev/null; kill -9 "$RUNNER" 2>/dev/null
    exit 1
  fi
  sleep 2
done
wait "$RUNNER"; code=$?
sleep 1; kill "$TAILER" 2>/dev/null
echo "::notice::Playwright exited with $code, $(( $(date +%s) - ${summary_at:-$(date +%s)} ))s after its summary"
exit $code
