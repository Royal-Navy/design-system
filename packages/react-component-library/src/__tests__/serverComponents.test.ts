import fs from 'fs'
import path from 'path'
import ts from 'typescript'

const SRC = path.resolve(__dirname, '..')
const ENTRY = path.join(SRC, 'index.ts')

const SERVER_SAFE_PACKAGES = [
  '@royalnavy/design-tokens',
  '@royalnavy/icon-library',
  '@tanstack/react-table',
  'classnames',
  'date-fns',
  'lodash',
  'polished',
  'react',
  'react-string-replace',
  'styled-components',
]

const IMPORT_SPECIFIER =
  /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|(?:import|require)\s*\(?\s*['"]([^'"]+)['"]/g
const HOOK_CALL = /\buse[A-Z]\w*\(/
const CONTEXT_CALL = /\bcreateContext\(/
const CONSTANT_OBJECT = /\bconst ([A-Z][A-Z0-9_]*) = \{/g

function isSourceModule(file: string): boolean {
  return (
    /\.tsx?$/.test(file) &&
    !/\.(test|stories|d)\.tsx?$/.test(file) &&
    !file.includes('__tests__')
  )
}

function readRuntimeSource(file: string): string {
  return ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {
      jsx: ts.JsxEmit.Preserve,
      module: ts.ModuleKind.ESNext,
      removeComments: true,
      target: ts.ScriptTarget.ESNext,
    },
    fileName: file,
  }).outputText
}

const sourceModules = fs
  .readdirSync(SRC, { recursive: true, encoding: 'utf8' })
  .map((file) => path.join(SRC, file))
  .filter(isSourceModule)

const runtimeSources = new Map(
  sourceModules.map((file) => [file, readRuntimeSource(file)])
)

function getRuntimeSource(file: string): string {
  return runtimeSources.get(file) ?? ''
}

function isClientModule(file: string): boolean {
  const [firstStatement] = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.ESNext
  ).statements

  return (
    firstStatement !== undefined &&
    ts.isExpressionStatement(firstStatement) &&
    ts.isStringLiteral(firstStatement.expression) &&
    firstStatement.expression.text === 'use client'
  )
}

function getImportSpecifiers(file: string): string[] {
  return [...getRuntimeSource(file).matchAll(IMPORT_SPECIFIER)].map(
    ([, fromSpecifier, bareSpecifier]) => fromSpecifier ?? bareSpecifier
  )
}

function resolveRelativeImport(
  file: string,
  specifier: string
): string | undefined {
  const base = path.resolve(path.dirname(file), specifier)

  return [
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ].find((candidate) => runtimeSources.has(candidate))
}

function getRelativeImports(file: string): string[] {
  return getImportSpecifiers(file)
    .filter((specifier) => specifier.startsWith('.'))
    .map((specifier) => resolveRelativeImport(file, specifier))
    .filter((resolved): resolved is string => resolved !== undefined)
}

function getPackageName(specifier: string): string {
  const segments = specifier.split('/')

  return specifier.startsWith('@')
    ? segments.slice(0, 2).join('/')
    : segments[0]
}

function collectServerModules(
  file: string,
  seen: ReadonlySet<string>
): ReadonlySet<string> {
  if (seen.has(file) || isClientModule(file)) {
    return seen
  }

  return getRelativeImports(file).reduce<ReadonlySet<string>>(
    (collected, dependency) => collectServerModules(dependency, collected),
    new Set([...seen, file])
  )
}

function toRelative(file: string): string {
  return path.relative(SRC, file)
}

const serverModules = [...collectServerModules(ENTRY, new Set())]
const clientModules = sourceModules.filter(isClientModule)

function findHookCalls(): string[] {
  return serverModules
    .filter((file) => HOOK_CALL.test(getRuntimeSource(file)))
    .map(toRelative)
}

function findContextCalls(): string[] {
  return serverModules
    .filter((file) => CONTEXT_CALL.test(getRuntimeSource(file)))
    .map(toRelative)
}

function findClientOnlyPackages(): string[] {
  return serverModules.flatMap((file) =>
    getImportSpecifiers(file)
      .filter((specifier) => !specifier.startsWith('.'))
      .map(getPackageName)
      .filter((packageName) => !SERVER_SAFE_PACKAGES.includes(packageName))
      .map((packageName) => `${toRelative(file)} imports ${packageName}`)
  )
}

function findExportedConstants(): string[] {
  return clientModules.flatMap((file) => {
    const source = getRuntimeSource(file)

    return [...source.matchAll(CONSTANT_OBJECT)]
      .map(([, name]) => name)
      .filter((name) =>
        new RegExp(`export const ${name}\\b|export \\{[^}]*\\b${name}\\b`).test(
          source
        )
      )
      .map((name) => `${toRelative(file)} exports ${name}`)
  })
}

describe('React Server Components', () => {
  it('reaches the client boundary from the package entry point', () => {
    expect(serverModules.length).toBeGreaterThan(0)
    expect(clientModules.length).toBeGreaterThan(0)
  })

  it.each([
    ['call React hooks', findHookCalls],
    ['create React context', findContextCalls],
    ['import packages that are not server-safe', findClientOnlyPackages],
  ])(
    "modules evaluated on the server don't %s outside a 'use client' module",
    (_, findViolations) => {
      expect(findViolations()).toEqual([])
    }
  )

  it("client modules don't export constant objects, which server components can't read", () => {
    expect(findExportedConstants()).toEqual([])
  })
})
