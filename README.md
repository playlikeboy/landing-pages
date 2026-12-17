# Curated Open-Source Landing Pages

A collection of **11 standalone, extracted open-source landing pages and marketing sites** sourced from top OSS products and templates on GitHub. Monorepo-extracted sites (`better-auth`, `midday`, `twenty`, `shadcn-taxonomy`) have had internal dashboards, docs trees, and workspace/Cloudflare/Prisma bindings stripped or vendored so each folder runs on its own, while preserving upstream visual design, styles, assets, and licenses.

## Included Landing Pages

### Extracted Product Marketing Sites (from OSS Flagship Repos)

| Folder | Upstream Project | License | Stack | Extracted Routes / Notes |
| --- | --- | --- | --- | --- |
| [`better-auth/`](./better-auth) | [better-auth/better-auth](https://github.com/better-auth/better-auth) | MIT ([LICENSE](./better-auth/LICENSE.md)) | Next.js 16.4, React 19, Tailwind CSS 4, Framer Motion, Fumadocs MDX | `/`, `/products/*`, `/pricing`, `/enterprise`, `/brand`, `/community`, `/changelog`, `/blog/*`, `/legal/*`. Docs subtree removed; Docs links point to `better-auth.com/docs`. Verified with `npm install --legacy-peer-deps && npx next build --webpack`. |
| [`midday/`](./midday) | [midday-ai/midday](https://github.com/midday-ai/midday) | AGPL-3.0 ([LICENSE](./midday/LICENSE)) | Next.js 16.2, React 19, Tailwind CSS, Framer Motion / Motion | `/`, `/about`, `/agents`, `/assistant`, `/bank-coverage`, `/chat/*`, `/compare/*`, `/computer`, `/customers`, `/download`, `/file-storage`, `/inbox`, `/insights`, `/integrations/*`, `/invoicing`, `/mcp/*`, `/policy`, `/pre-accounting`, `/pricing`, `/sdks`, `/story`, `/support`, `/terms`, `/testimonials`, `/time-tracking`, `/transactions`, `/updates/*`. Minimal `@midday/*` packages vendored in `./midday/vendor/`. Verified with `npm install --legacy-peer-deps && npx next build --webpack`. |
| [`twenty/`](./twenty) | [twentyhq/twenty](https://github.com/twentyhq/twenty) | AGPL-3.0 ([LICENSE](./twenty/LICENSE)) | Next.js 16.4, React 19, Linaria (`@wyw-in-js`), Lingui, Three/Halftone | `/[locale]/` (`/`, `/apps`, `/customers`, `/halftone`, `/partners`, `/pricing`, `/privacy-policy`, `/product`, `/releases`, `/support`, `/terms`, `/why-twenty`). Minimal `twenty-shared` / `twenty-ui` theme tokens vendored in `./twenty/src/vendor/`; Cloudflare bindings decoupled. Verified with `npx next typegen && npx tsc --noEmit` (Turbopack required on standard glibc >= 2.27 hosts for `next-with-linaria`). |
| [`shadcn-taxonomy/`](./shadcn-taxonomy) | [shadcn-ui/taxonomy](https://github.com/shadcn-ui/taxonomy) | MIT ([LICENSE](./shadcn-taxonomy/LICENSE.md)) | Next.js 13.3 App Router, React 18, Tailwind CSS 3, Contentlayer, Radix UI | `/`, `/pricing`, `/blog/*`, `/privacy`, `/terms`, `/api/og`. Dashboard, editor, auth, Prisma DB, and Stripe routes removed. Verified clean `npm run build` (13 routes). |

### Curated Open-Source Landing Page Templates

| Folder | Upstream Project | License | Stack | Notes |
| --- | --- | --- | --- | --- |
| [`leomiranda-shadcn-landing/`](./leomiranda-shadcn-landing) | [leoMirandaa/shadcn-landing-page](https://github.com/leoMirandaa/shadcn-landing-page) | MIT ([LICENSE](./leomiranda-shadcn-landing/LICENSE)) | Vite 5, React 18, TypeScript, Tailwind CSS 3, Shadcn UI | SaaS landing page sections (hero, sponsors, benefits, features, services, testimonials, team, pricing, FAQ, footer). Verified `npm install && npm run build`. |
| [`nobruf-shadcn-landing/`](./nobruf-shadcn-landing) | [nobruf/shadcn-landing-page](https://github.com/nobruf/shadcn-landing-page) | MIT ([LICENSE](./nobruf-shadcn-landing/LICENSE)) | Next.js 14.2, React 18, Tailwind CSS 3, Shadcn UI | Next.js App Router port/variant of the Shadcn SaaS landing template. Verified `npm install && npm run build`. |
| [`next-saas-lp/`](./next-saas-lp) | [souhaildev0/next-saas-lp](https://github.com/souhaildev0/next-saas-lp) | MIT ([README](./next-saas-lp/README.md)) | Next.js 15.2, React 19, Tailwind CSS 4, Motion / Framer Motion, Lenis | Smooth-scrolling SaaS marketing template. Verified `npm install && npm run build`. |
| [`astroship/`](./astroship) | [surjithctly/astroship](https://github.com/surjithctly/astroship) | GPL-3.0 ([LICENSE](./astroship/LICENSE)) | Astro 7, Tailwind CSS 4 | Fast static SaaS starter with `/`, `/about`, `/pricing`, `/blog`, `/contact`, and `404` (10 built pages). Verified `npm run build` (use `@img/sharp-wasm32` if your OS lacks native `sharp` glibc requirements). |
| [`magicui-portfolio/`](./magicui-portfolio) | [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) | MIT ([LICENSE](./magicui-portfolio/LICENSE)) | Next.js 16.1, React 19, Tailwind CSS 4, Motion, Magic UI, Content Collections | Personal/founder landing & portfolio template with `/`, `/blog/*` (12 built routes). Verified `npx next build --webpack`. |
| [`cruip-open-react/`](./cruip-open-react) | [cruip/open-react-template](https://github.com/cruip/open-react-template) | GPL-3.0 ([README](./cruip-open-react/README.md)) | Next.js 15.1, React 19, Tailwind CSS 4 | Dark SaaS/startup landing page (home, sign-in/up/reset auth templates). Verified `npx tsc --noEmit` & `npx next dev` (`200 OK` on `/`). |
| [`cruip-simple-light/`](./cruip-simple-light) | [cruip/tailwind-landing-page-template](https://github.com/cruip/tailwind-landing-page-template) | GPL-3.0 ([README](./cruip-simple-light/README.md)) | Next.js 15.1+, React 19, Tailwind CSS 4 | Light SaaS landing page ("Simple"). Verified `npx next typegen && npx tsc --noEmit` & `npx next dev` (`200 OK` on `/`). |

---

## Quick Start

Pick any folder and run it independently:

```bash
cd better-auth
npm install --legacy-peer-deps   # plain `npm install` works for standalone templates
npm run dev
```

For production builds on older Linux hosts (glibc < 2.27 where native SWC/Turbopack binaries aren't supported), run Next.js 16 apps with `npx next build --webpack`.

## Licensing & Attribution

Each subdirectory retains its original upstream license (`LICENSE`, `LICENSE.md`, or license terms in `README.md`) and copyright notices. Always review the license of the specific folder you choose before shipping or redistributing.
