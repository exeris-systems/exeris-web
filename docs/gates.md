---
title: "Build gates of exeris.eu"
type: reference
visibility: public
owning-repo: exeris-web
status: active
last-verified: 2026-10-29
---

# Build gates

- **Claims and content** (`scripts/check-content.mjs`, also a unit test): every claim a page
  references exists and is quotable; every evidence excerpt is a verbatim part of its claim;
  the copy of every quoted claim matches `content/meta/claims.lock.json`; no numeric literal
  appears in `content/` or `src/content/` outside a claim reference or an entry of
  `content/meta/number-allowlist.json`, each of which names its source; a view names only known
  `CUSTOM` blocks, gives children only to a block that lays them out, uses only known count
  tokens and has an entry in `content/meta/seo.json`; every `CUSTOM` block of
  `src/app/blocks/names.ts` has exactly one component in `src/app/blocks/` that declares its
  selector and exports its class.
- **SKU cards** (`scripts/check-content.mjs`): a card names a SKU of the registry, and every SKU
  with a public repository has an authored card.
- **Repository summaries** (`scripts/check-content.mjs`): the README sentence a cap card shows is
  held to the readiness rules.
- **Readiness wording** (`scripts/check-content.mjs`, also a unit test): see below.
- **Output** (`scripts/verify-dist.mjs`, with `docs` or `lab` as an argument for those
  applications): every route of the site and of the docs has its own HTML with title,
  description, canonical and Open Graph tags on its own host and no unresolved content token;
  in the site and the docs, the applications with a route list, every link within the
  application names one of its routes or a file of its output, and an anchor in it an element id
  on that page; every application carries `_headers` whose `script-src` is exactly `'self'`, or
  `'self' 'wasm-unsafe-eval'` for the docs, and makes no third-party request, names no
  tracker (by its host or script name, so an ordinary word in a document's prose is not one), runs
  no inline script and writes no cookie.
- **Lighthouse CI** (`lighthouserc.json`): performance ≥ 0.8, accessibility ≥ 0.9,
  best practices ≥ 0.9, SEO ≥ 0.9 on the static output.

## Readiness wording

Nothing is released as a product today, so copy must not say that something is sold, supported,
hosted or licensed for production, or invite a sales conversation. The check scans every authored
string: view titles and the props of every node, `RICH_TEXT` included (links too), the typed site
content, the SEO and search-index meta files, the README sentences cap cards show, and the string
literals of the docs and lab applications (`projects/docs/src/app`, `projects/lab/src/app`, not
the generated documents), and rejects the phrases of `READINESS_RULES` in
`scripts/check-content.mjs`: sold or
sale, buy and purchase, `production`, support as an offering, a service-level agreement, `CVE`, a hosted or managed
service, a control plane, a production, runtime, perpetual or commercial licence, a subscription or
one-time fee, air-gapped and on-prem, "Contact us" and "Contact sales", "Discuss fit", "request a
demo", "book a demo" and "get a quote", and any
address on `console.exeris.eu` (which no component or public file may carry either).

Two things keep a legitimate technical use from failing the build:

- Copy attached to a SKU whose `status` is `released` is exempt: a node whose `sku` prop names it and the
  nodes nested in it, or an element of a `skus` list with its `id`. Copy attached to a `poc` or `snapshot` SKU, and all
  site-wide copy, is held to the rules. Quoted claim copy is not authored text and is gated by the
  claims lock.
- `content/meta/readiness-allowlist.json` permits one phrase for one rule, optionally for one view,
  with the reason. Two entries today, both for the SKUs page: the API Gateway's own `admin-control-plane`
  capability, and the name of the licence under which a SKU's source is published at its first release.

When a SKU is released, its exemption follows from the registry; nothing else in the site changes.

The check matches words, not meaning. A sentence that implies readiness or adoption without a
listed word, such as "the application runs on it", passes and is left to review; a green check is
evidence only for the phrases the rules name. The cost runs the other way: every legitimate
technical use of a listed word needs its own allowlist entry with a reason.

`.github/workflows/ci.yml` runs install, data (fetch errors fall back to the committed JSON; CI publishes nothing), a
notice listing what changed upstream since `src/data` was committed, generation, the content check,
the determinism check, lint, tests, the build, the docs and lab builds and Lighthouse CI
(`npm run lighthouse`), and uploads
the Lighthouse reports as a build artifact.
