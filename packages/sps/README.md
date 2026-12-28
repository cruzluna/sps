# sps frontend

A fully static, read-only archive of Simple Prompt Storage. Every page is
prerendered at build time; there is no server or API.

```bash
bun install
bun run dev     # http://localhost:5173
bun run build   # static site in build/client
```

The prompts live in `app/.server/prompts.json`, a snapshot of the API's database
taken when it was retired. Edit that file and rebuild to change them.
