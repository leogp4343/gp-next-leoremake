# File catalog example

The [framework](framework/scripts/main.js) reads a text file from each of two packs and registers a catalog service. [run.mjs](run.mjs) prints the catalog and checks that the service disappears when the framework stops.

Run from the repository root with Node.js 24 and npm.

```sh
npm install --ignore-scripts --no-audit --no-fund
node examples/file-contributions/run.mjs
```

Expected output

```text
First contribution · example.file-content-one · 30 bytes
Second contribution · example.file-content-two · 31 bytes
```

Both [content-one](content-one/pack.json) and [content-two](content-two/pack.json) list the framework in `depends`. Change `label` in [the first definition](content-one/content/definition.json) and rerun the example to see the first line change.

The framework runs with your Node.js permissions. Only run scripts you trust.
