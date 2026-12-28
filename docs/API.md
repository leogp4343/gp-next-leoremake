# JS Mod API v2

A mod's [pack.json](../examples/file-contributions/framework/pack.json) points to a script through `js.entry`. That script exports [`setup(ctx)`](../examples/file-contributions/framework/scripts/main.js). GP-Next passes the mod its files, services and other APIs through `ctx`.

The [TypeScript declarations](../types/gp-next-api.d.ts) cover the subset of GP-Next 1.7.2 documented here.

## Package files

Use `ctx.files.own()` for your own files and `ctx.files.from(id)` for a declared dependency.

```js
const reader = ctx.files.own()
const text = await reader.readText('defaults.json')
if (text === null) throw new Error('Missing defaults.json')
const defaults = JSON.parse(text)
```

Paths are relative to the pack root. A missing file returns `null`. An invalid path or an inactive reader raises an error. Get a fresh reader each time `setup` runs.

A framework can read contributions from packs that list it in `depends`. The [file catalog](../examples/file-contributions/) uses `ctx.files.contributions()` to find each pack's `content/definition.json`. These readers exclude scripts.

## Services

Once the framework has read both definitions, it registers `example.file-catalog`. Another mod can call `list()` to get the catalog entries.

```js
const result = ctx.services.resolve('example.file-catalog', { minVersion: '1.0.0' })
if (result.ok) {
    const entries = result.service.api.list()
    console.log(entries.map(entry => entry.label))
}
```

When the provider stops, its service handles expire. Call `resolve()` again after the provider restarts.

## Other interfaces

| Context member | Purpose |
| --- | --- |
| `meta` | Read the pack identity, version and declared dependencies. |
| `runtime` | Track tasks, schedule timers and register cleanup with `onDispose`. |
| `events` | Publish and subscribe to named events. |
| `settings` | Define a settings schema, read values and observe updates. |
| `controls` | Define live controls grouped in a panel. |

## Module index

The standalone example imports these modules directly. Mods use `ctx`.

| Directory | Contents |
| --- | --- |
| [packages](../gp-next/packages/) | Dependency ordering, manifest checks, version ranges, paths and ZIP snapshots |
| [api/host](../gp-next/api/host/) | Read-only package files and contributions |
| [runtime](../gp-next/runtime/) | Service and control registries, task lifetime, events and shared data |
| [configuration](../gp-next/configuration/) | Settings changes, configuration validation and confirmation state |
| [content](../gp-next/content/) | JSON and JSON5 parsing, copying and restoration |
| [features](../gp-next/features/) | JSON comparison, list caching, frame history and mod settings forms |
| [ui](../gp-next/ui/), [settings](../gp-next/settings/), [localization](../gp-next/localization/) | DOM components, keyboard shortcuts and selected English, Chinese and Spanish messages |

This directory includes three partial modules. `extension-identity.js` checks only the ID prefix. `mod-operation-plan.js` validates and freezes configurations. Language changes in `i18n.js` last for the current session.

The UI components require a DOM. In browsers, the ZIP reader uses Vite's inline worker import for large archives.
