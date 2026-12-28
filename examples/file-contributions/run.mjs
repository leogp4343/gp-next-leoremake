import { readFile, readdir } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { createPackSnapshot } from '../../gp-next/packages/pack-snapshot.js'
import { createModFilesPlan } from '../../gp-next/api/host/mod-files.js'
import { createModRuntimeScope } from '../../gp-next/runtime/mod-runtime-scope.js'
import { createModServiceRegistry } from '../../gp-next/runtime/mod-service-registry.js'
import { setup } from './framework/scripts/main.js'

async function capture(dir) {
    const root = join(import.meta.dirname, dir)
    const entries = []
    for (const file of await readdir(root, { recursive: true, withFileTypes: true })) {
        if (!file.isFile()) continue
        const path = join(file.parentPath, file.name)
        entries.push([relative(root, path).split(sep).join('/'), new Uint8Array(await readFile(path))])
    }
    const snapshot = await createPackSnapshot(entries)
    const meta = JSON.parse(snapshot.readText('pack.json'))
    return { dir, meta, snapshot, contentDigest: snapshot.digest }
}

const packs = await Promise.all(['framework', 'content-one', 'content-two'].map(capture))
const namespace = packs[0].meta.uuid
const scope = createModRuntimeScope({ namespace })
const owner = { namespace, scope, state: 'setup' }
const registry = createModServiceRegistry()
const files = createModFilesPlan(packs, {
    fileLoader: { getPackSnapshotFrom: dir => packs.find(pack => pack.dir === dir)?.snapshot },
    getRuntime: id => id === namespace ? owner : undefined,
    isCurrent: candidate => candidate === owner,
}).forRuntime(owner)

try {
    await setup({ files, services: { provide: def => registry.provide(namespace, scope, def) } })
    owner.state = 'active'
    const result = registry.resolve(namespace, scope, 'example.file-catalog')
    if (!result.ok) throw new Error(result.reason)
    const catalog = result.service.api.list()
    for (const item of catalog) console.log(item.label + ' · ' + item.namespace + ' · ' + item.byteLength + ' bytes')
    if (catalog.length !== 2) throw new Error('Expected two contributions')
} finally {
    await scope.dispose()
}
if (registry.list().length) throw new Error('Catalog still registered after disposal')
