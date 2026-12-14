import assert from 'node:assert/strict'

export function assertNoRuntimeDependencies (manifest) {
  // Published manifests can omit empty dependency maps.
  for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
    if (manifest[field] !== undefined) assert.deepEqual(manifest[field], {}, `Expected an empty or omitted ${field} map`)
  }
  for (const field of ['bundleDependencies', 'bundledDependencies']) {
    const value = manifest[field]
    if (value !== undefined && value !== false) assert.deepEqual(value, [], `${field} must not add runtime dependencies`)
  }
}
