import { expect, it } from 'vitest'
import { assertNoRuntimeDependencies } from './package-dependencies.mjs'

it('accepts both published and local manifests with no runtime dependencies', () => {
  assertNoRuntimeDependencies({})
  assertNoRuntimeDependencies({ dependencies: {}, optionalDependencies: {}, peerDependencies: {} })
  assertNoRuntimeDependencies({ bundleDependencies: false, bundledDependencies: [] })
})

it.each(['dependencies', 'optionalDependencies', 'peerDependencies'])('rejects nonempty or malformed %s', field => {
  for (const value of [{ example: '1.0.0' }, null, []]) {
    expect(() => assertNoRuntimeDependencies({ [field]: value })).toThrow(field)
  }
})

it.each(['bundleDependencies', 'bundledDependencies'])('rejects enabled %s', field => {
  for (const value of [true, ['example']]) {
    expect(() => assertNoRuntimeDependencies({ [field]: value })).toThrow(field)
  }
})
