export async function setup(ctx) {
    const defaults = JSON.parse(await ctx.files.own().readText('defaults.json'))
    if (defaults.encoding !== 'utf-8') throw new Error('Unsupported content encoding')
    const catalog = []
    for (const content of ctx.files.contributions()) {
        const text = await content.readText('content/definition.json')
        if (text === null) continue
        const definition = JSON.parse(text)
        const bytes = await content.readBytes(definition.file)
        if (!bytes) throw new Error(`Missing content file: ${content.namespace}/${definition.file}`)
        catalog.push({
            namespace: content.namespace,
            version: content.version,
            contentDigest: content.contentDigest,
            label: definition.label,
            byteLength: bytes.length,
            files: content.listPaths(),
        })
    }
    ctx.services.provide({
        id: 'example.file-catalog', version: '1.0.0',
        api: { list: () => catalog.map(entry => ({ ...entry, files: [...entry.files] })) },
    })
}
