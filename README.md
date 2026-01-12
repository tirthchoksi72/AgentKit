# agentkit

**Make websites agent-readable, not just human-readable.**

`agentkit` is a lightweight JavaScript toolkit that allows websites to expose authoritative, structured, machine-readable truth for AI agents — without scraping HTML, gaming SEO, or parsing UI.

> This is not another SEO or schema library.
> This is an Agent Interface Layer for the modern web.

## Why agentkit?

### Problem today

**AI agents:**
* Scrape HTML
* Guess intent
* Hallucinate outdated or unavailable information

**Websites:**
* Are built for humans and search engines
* Do not expose canonical, machine-readable truth

### Result
Agents waste tokens, make wrong assumptions, and misrepresent websites.

**agentkit fixes this gap.**

## Core idea

Every website should expose one deterministic endpoint that answers:
* Who are you?
* What information is authoritative?
* What constraints exist?
* Where is the structured truth?

### Canonical discovery endpoint
`/.well-known/agent.json`

Agents fetch this first. Search and scraping become fallbacks, not defaults.

## Packages

This project publishes two npm packages:

* **`agentkit-web`**: For website owners to expose agent-readable data.
* **`agentkit-agent`**: For AI agents to consume that data safely.

## Installation

```bash
npm install agentkit-web agentkit-agent
```

## Usage — Website side (agentkit-web)

### Define canonical site truth

```typescript
import { defineSite, serveAgent } from "agentkit-web";

const site = defineSite({
  site: "minimoir.com",
  description: "Luxury minimalist silver jewellery",
  endpoints: {
    products: "/agent/products.json",
    policies: "/agent/policies.json"
  },
  constraints: {
    delivery_available: false
  }
});

export const GET = serveAgent(site);
```

This exposes:
`GET /.well-known/agent.json`

### Example response

```json
{
  "schema_version": "0.1",
  "site": "minimoir.com",
  "authority": "official",
  "description": "Luxury minimalist silver jewellery",
  "last_updated": "2026-01-12T12:00:00Z",
  "endpoints": {
    "products": "/agent/products.json",
    "policies": "/agent/policies.json"
  },
  "constraints": {
    "delivery_available": false
  }
}
```

## Usage — Agent side (agentkit-agent)

### Fetch canonical site truth

```typescript
import { fetchAgentTruth } from "agentkit-agent";

const truth = await fetchAgentTruth("https://minimoir.com");

if (truth?.constraints.delivery_available === false) {
  console.log("Delivery is currently unavailable.");
}
```

### Recommended agent logic
1. Fetch `/.well-known/agent.json`
2. If present → trust structured truth
3. If missing → fallback to search or scraping

## What agentkit is NOT

* Not SEO
* Not schema.org
* Not a crawler
* Not a search engine
* Not a ranking signal

`agentkit` does not affect UI, page layout, or search rankings.

## Design principles

* **Deterministic over probabilistic**
* **Intent-based, not page-based**
* **Minimal schema**
* **Flat JSON**
* **Zero UI coupling**
* **Zero SEO coupling**

If a feature increases ambiguity, it does not belong here.

## Who should use agentkit?

**Website owners**
* SaaS products
* D2C brands
* Developer documentation

**Agent builders**
* APIs and platforms
* RAG pipelines
* Autonomous agents
* Enterprise assistants
* Tool-using LLM systems

## Why agents will prefer this

* Fewer HTTP calls
* Lower token usage
* No HTML parsing
* No SEO spam
* Explicit constraints
* Reduced hallucinations

## Versioning

* **0.x** — Schema evolving
* **1.0.0** — Schema locked and stable

Current version: **0.1**

## Roadmap (intentionally small)

* Validation helpers
* Schema linting
* Trust signatures
* Change detection

No crawling. No bloat.

## Philosophy

> The future web is not just human-readable or search-readable.
> It must also be agent-readable.

`agentkit` is a small but foundational step in that direction.

## License

MIT