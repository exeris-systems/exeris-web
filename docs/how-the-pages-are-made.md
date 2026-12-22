---
title: "How the pages of exeris.eu are made"
type: explanation
visibility: public
owning-repo: exeris-web
status: active
last-verified: 2026-10-29
---

# How the pages of exeris.eu are made

Pages are documents of the Exeris presentation IR (`ViewMetadata`, the shape the SDK's `@View`
processor writes and `@exeris/codegen-ts` reads): one `content/views/view_<name>.json` per page,
a list of regions holding typed blocks. Authored copy is in the blocks' props; SEO titles and
descriptions are in `content/meta/seo.json`. The IR is the source a CMS or Studio can later store
unchanged.

`prebuild` regenerates `src/app/generated` from those documents with `exeris-gen`
(`@exeris/codegen-ts`, pinned in `package.json`; settings in `exeris-codegen.json`). Every
page is the component the generator emits, and the generated tree is neither committed nor edited.

The generator writes the pages, their routes and the binding of each block's props; it does not
write what renders the blocks or the application around them. Almost every block of the IR is a
`CUSTOM` block, rendered by a component of `src/app/blocks/`, because the generator's built-in
block types say less than the site's blocks do: a `HERO` titles itself with an `<h2>`, a `CARD` has
no tone, tags or list of points, a link with a fragment (`/pricing#contact`) in either loses its
anchor, and none of them resolves a `{…}` token. The shell (navigation, footer, command palette),
the SEO strategy, the build-time data the blocks read and the static prerender setup are the site's
own code. Each of those moves into the generator once it can emit it, and the site then deletes its
copy.

How the site uses the generator today:

- `scaffold: false` writes the pages, their routes and `view.routes.ts` and no app around them;
  `src/app/app.routes.ts` spreads `viewRoutes` and, last, `notFoundRoutes`, which answers any
  other path with the view routed at `404`; `app.routes.server.ts` spreads the generated prerender
  list, `viewServerRoutes`.
- Every view declares `layout: "site"`. The generated `layouts/site.layout.ts` holds the
  document's only `<main>`, around the routed page.
- A `CUSTOM` block's component is the file directly in `src/app/blocks` (`customBlocksDir`) whose
  selector is the block's `customType` in kebab case (`ExCardGrid`, `ex-card-grid`); the generated
  page imports the component and binds the block's `props` JSON to its `props` input. A block that
  lays out children receives them as projected content (`<ng-content />`). The content check fails
  when a block in `src/app/blocks/names.ts` has no such file, or more than one.
- `viewHeading: "none"`: the first block of every page carries the page `<h1>`; the generator adds
  none.
- The generator owns the files in `src/app/generated/.exeris-codegen-manifest`: it rewrites them
  when the IR changes and prunes the pages of a deleted view.
- SEO titles, descriptions and canonical URLs are not part of the IR. `SeoTitleStrategy` sets
  them from `content/meta/seo.json` by view name, which it reads from the `view` entry the
  generator writes in each route's data.
- The static prerender setup is the site's own (`main.server.ts`, `app.config.server.ts`,
  `app.routes.server.ts`), and so are `404.html`, `sitemap.xml` and `robots.txt`
  (`scripts/postbuild.mjs`): with `scaffold: false`, `render: "ssg"` adds only the prerender list.

## Brand and theme

The look is brand kit v6 on top of [`@exeris/ui-kit`](https://www.npmjs.com/package/@exeris/ui-kit):

- `src/styles.css` imports the kit's `theme`, `styles` and `theme-exeris` entries, then the
  shared shell's `brand.css`, `fonts.css` and `shell.css` from `projects/shell/styles/`, then the
  site's own `src/styles/site.css`, and activates the theme with `data-theme="exeris"` on
  `<html>`.
- `projects/shell/styles/brand.css` is the only stylesheet that holds brand colour values; the
  other places, all repeating the page background, are the `theme-color` meta in each
  application's `index.html` and `theme_color` and `background_color` in
  `projects/shell/public/site.webmanifest`. `brand.css` declares the v6
  token names (`--ex-flow-blue`, `--ex-flow-cyan`, `--ex-flow`, `--ex-evidence`, the surface,
  text and line scales, the status colours) and the v6 primitives, and re-points the installed
  theme's rules that still read the earlier palette. When the kit's own `theme-exeris` ships v6,
  delete `brand.css` and its import line; nothing else changes.
- Evidence Orange (`--ex-evidence`) is reserved for figures bound to a registered claim id.
- Brand assets (mark, lockups, icons, social card) are the shipped files of the brand kit, in
  `projects/shell/assets/brand/`; they are never redrawn.
- IBM Plex Sans and Mono are self-hosted from `@fontsource`.
