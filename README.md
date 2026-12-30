# agentkit

> 📦 **Migrated from [@Tirthchoksi22](https://github.com/Tirthchoksi22/AgentKit)**: this is my own project, moved here from my original GitHub account. I lost access to that account after losing its security credentials (2FA/recovery), so I've moved all my repositories to this new account, [@tirthchoksi72](https://github.com/tirthchoksi72). The full commit history is preserved, and you can compare it with the original repo.


**Make websites agent-readable, not just human-readable.**

`agentkit` is a tiny TypeScript toolkit. It lets a website publish one authoritative, machine-readable description of itself at `/.well-known/agent.json`, and lets AI agents fetch that description instead of scraping HTML and guessing.

## Why

AI agents today scrape pages, guess intent, and end up repeating outdated or wrong information. Websites are built for humans and search engines, and they don't expose a canonical "this is the truth about us" endpoint. `agentkit` adds one: a deterministic JSON document that agents read first, with scraping as the fallback.

## Packages

An npm workspaces monorepo with two packages:

| Package | Path | For | Exports |
|---|---|---|---|
| `agentkit-web` | `packages/web` | Website owners | `defineSite`, `serveAgent`, types `AgentSiteConfig`, `AgentSiteRoute` |
| `agentkit-agent` | `packages/agent` | Agent builders | `fetchAgentTruth` |

Both are written in TypeScript and compiled with `tsc` to `dist/`.

## Website side – `agentkit-web`

```ts
import { defineSite, serveAgent } from "agentkit-web";

const site = defineSite({
  name: "minimoir.com",
  description: "Luxury minimalist silver jewellery",
  routes: [
    { path: "/agent/products.json", name: "products", description: "Full product catalogue" },
    { path: "/agent/policies.json", name: "policies", description: "Shipping and return policies" },
  ],
  capabilities: ["catalogue", "policies"],
});

// serveAgent returns { GET } – a handler that responds with the config as JSON
// (Content-Type: application/json, Access-Control-Allow-Origin: *).
// Mount it at /.well-known/agent.json, e.g. in a Next.js route handler:
export const { GET } = serveAgent(site);
```

Config shape:

```ts
interface AgentSiteRoute {
  path: string;
  name: string;
  description: string;
  params?: Record<string, string>;
}

interface AgentSiteConfig {
  name: string;
  description: string;
  routes: AgentSiteRoute[];
  capabilities?: string[];
}
```

## Agent side – `agentkit-agent`

```ts
import { fetchAgentTruth } from "agentkit-agent";

const truth = await fetchAgentTruth("https://minimoir.com");

if (truth) {
  // use the structured data
} else {
  // no agent.json – fall back to search or scraping
}
```

`fetchAgentTruth(baseUrl)`:

1. Requests `GET {baseUrl}/.well-known/agent.json` with `Accept: application/json`.
2. Returns `null` if the response isn't OK.
3. Throws `Unsupported agent schema` unless the document has `"schema_version": "0.1"`.
4. Otherwise returns the parsed JSON.

> **Note:** the agent package expects a `schema_version` field, which `agentkit-web` doesn't add yet. Until the two are aligned, include `schema_version: "0.1"` in the object you serve.

## Development

```bash
git clone https://github.com/tirthchoksi72/AgentKit.git
cd AgentKit
npm install
npm run build   # runs tsc in every workspace
```

## Design principles

- Deterministic over probabilistic
- Minimal, flat JSON schema
- No coupling to UI, page layout or SEO

## Roadmap

- Align the web and agent schemas (`schema_version`)
- Validation helpers and schema linting
- Trust signatures
- Change detection

## License

MIT
