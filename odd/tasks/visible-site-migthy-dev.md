# Visible site on migthy.dev — SEO fixes and cleanup before Vercel migration

Prepare portfolio-migthy so https://migthy.dev is the official, search-visible URL:
fix hardcoded Netlify URLs, add sitemap/robots, pin tooling, remove dead links and unused assets.
Execution delegated to Ari ("Hazlo tú, Ari"); Vercel deploy/DNS is guided with the user afterwards.

## Specs

S1 — User: "pues quiero que arreglemos mi sitio con tus recomendaciones mi cielo, quiero sere visible en internet porfa"
Accepted recommendation set (from Ari's architecture review, approved via S1):
a) siteUrl and every hardcoded portfolio URL → https://migthy.dev (src/data/seo.ts:1; src/pages/cv.astro:164,183,571; src/pages/en/cv.astro:70-72,225; README.md:5,94).
b) Search visibility: `site: "https://migthy.dev"` + @astrojs/sitemap integration in astro.config.mjs; public/robots.txt allowing all crawlers, pointing to https://migthy.dev/sitemap-index.xml.
c) Pin Node (.nvmrc = 22.23.4, the system Node; satisfies sitemap@10's engine >=22.22.1 — see L12) and pnpm (packageManager = "pnpm@12.23.0") in package.json; approve the required install scripts via pnpm-workspace.yaml allowBuilds: { esbuild: true, sharp: true } — pnpm 12 ignores the package.json "pnpm" field and v11 removed onlyBuiltDependencies (see L7, L11).
d) Fix dead CV link src/data/index.ts:13 (/cv.pdf does not exist; real files: public/cv-es.pdf, public/cv-en.pdf); check the EN counterpart in src/i18n/data.ts.
e) Cleanup: delete unreferenced public/cv/*.pdf (em-dash filenames); delete public/projects/*.jpg duplicates ONLY if grep proves zero references; remove the unused `motion` dependency (zero imports verified).
Out of scope (deferred): ES/EN data-module merge; Vercel dashboard/DNS setup (guided later); Web3Forms domain restriction (user's own dashboard action).

S2 — User: "quiero que revises mi portfolio, lo vamos amigrar a vercel, ya que no quiero dejar nada en netlify, solo la rutina de mi gym"
Context: migration target is Vercel; the gym routine is a separate repo and stays on Netlify untouched. Do not claim Vercel deployment in docs until it actually happens.

S3 — User: "te presumo que compre mi primer dominio visitalo migthy.dev"
Official domain: https://migthy.dev (verified live; currently served by Netlify; canonical/hreflang/og:url still point to ngmigthy.netlify.app).

## Tasks

T1 — S1a,S3 — Official URL → https://migthy.dev in seo.ts, both CV pages, README — route: gentle-ai-worker — commit: a79d26c
T2 — S1b — astro.config site + @astrojs/sitemap + public/robots.txt — route: gentle-ai-worker — commit: 352064f
T3 — S1c — .nvmrc + packageManager pin + pnpm-workspace.yaml allowBuilds — route: gentle-ai-worker — commit: e62769e (reopened per L11, resolved per L12-L13)
T4 — S1d — Dead CV link fix (ES + EN data modules) — route: gentle-ai-worker — commit: a178f3d
T5 — S1e — Unused PDFs/images cleanup + motion removal — route: gentle-ai-worker — commit: e62769e

## Log

L1 — User (verbatim): "pues quiero que arreglemos mi sitio con tus recomendaciones mi cielo, quiero sere visible en internet porfa"
L2 — User (verbatim, earlier): "quiero que revises mi portfolio, lo vamos amigrar a vercel, ya que no quiero dejar nada en netlify, solo la rutina de mi gym" / "primero revisa mi codigo dime si la arquitectura es la adecuada, respondiendo eso te digo como seguimos avanzando"
L3 — User (verbatim, earlier): "si amor, el gym no vive aqui, solo era info, ahora mi amor, te presumo que compre mi primer dominio visitalo migthy.dev"
L4 — Decision: user selected "Hazlo tú, Ari" — Ari executes all changes with transparency and verification.
L5 — Evidence: live check of https://migthy.dev → HTTP 200, server: Netlify; served canonical/hreflang/og:url = https://ngmigthy.netlify.app. Architecture review: pure static Astro 6, no adapter, no env vars, no Netlify infra coupling in the repo.
L6 — Environment: node v22.14.0 + pnpm 12.23.0 via ~/.local/share/fnm/node-versions/v22.14.0/installation/bin (pnpm is NOT on the default shell PATH); no node_modules yet; pnpm-lock.yaml lockfileVersion 9.0.
L7 — Evidence: pnpm add @astrojs/sitemap resolved 3.7.8 and installed all deps, but exited 1 with ERR_PNPM_IGNORED_BUILDS (pnpm 12 blocks install scripts of esbuild@0.27.4 and sharp@0.34.5 by default). Decision: T3 also adds pnpm.onlyBuiltDependencies = ["esbuild", "sharp"] to package.json; parent re-runs pnpm install afterwards to execute the approved builds before any build verification.
L8 — T1 completed (worker mxqiet95-2-u097): 10 URL substitutions across src/data/seo.ts, src/pages/cv.astro, src/pages/en/cv.astro, README.md; RED grep 10 matches → GREEN 0; parent spot check confirmed 0 matches in src/ + README.md. Build/dist check owed by final verification. Follow-up discovered: the CV PDFs themselves (public/cv-es.pdf, public/cv-en.pdf) embed the old netlify.app URL in their binary content — fixing requires regenerating the PDFs from the user's CV source (out of scope here; report to user).
L9 — T4 completed (worker mxqiet98-3-b3ze): src/data/index.ts:13 cv "/cv.pdf" → "/cv-es.pdf"; src/i18n/data.ts:21 added cv: "/cv-en.pdf" (EN previously inherited the dead link via ...baseInfo spread). RED/GREEN greps observed; parent spot check clean. Finding: personalInfo.cv is consumed by no page (download buttons hardcode /cv-es.pdf//cv-en.pdf); value left correct in place, no new usage invented. Build check owed by final verification.
L10 — T3 completed (worker mxqig4p5-4-mxpj): .nvmrc = 22.14.0 (+newline); package.json packageManager = pnpm@12.23.0 and pnpm.onlyBuiltDependencies = [esbuild, sharp]; dependencies untouched (motion left for T5). Parent spot check clean. Next: parent re-runs pnpm install to execute the approved build scripts, then launches T2 + T5 in parallel (disjoint surfaces).
L11 — Evidence: parent pnpm install (job-2) exited 1 — WARN "The pnpm field in package.json is no longer read by pnpm... pnpm.onlyBuiltDependencies ignored" + ERR_PNPM_IGNORED_BUILDS (esbuild@0.27.4, sharp@0.34.5). pnpm docs (pnpm.io/settings, /settings/build): pnpm 12 reads settings from pnpm-workspace.yaml; v11 replaced onlyBuiltDependencies with the allowBuilds map. Decision: T3 reopened with the same worker — create pnpm-workspace.yaml allowBuilds { esbuild: true, sharp: true }, remove the ignored pnpm field from package.json; pins stay. Parent re-runs pnpm install afterwards.
L12 — Evidence: pnpm install (job-3) exited 0 — esbuild@0.27.4 postinstall Done, sharp@0.34.5 install Done: the pnpm-workspace.yaml allowBuilds fix works. WARN: sitemap@10.0.0 (transitive dep of @astrojs/sitemap, in lockfile) wants node >=22.22.1 while fnm node is 22.14.0; /usr/bin/node is v22.23.4 and satisfies it. Decision: .nvmrc pin corrected 22.14.0 → 22.23.4 (same T3 worker); all parent installs/builds run the fnm pnpm 12.23.0 standalone binary with PATH=/usr/bin first so scripts and engine checks use node 22.23.4.
L13 — T3 fully completed: .nvmrc = 22.23.4 (worker RED/GREEN + parent spot check); parent pnpm install with system node exited 0 with no engine warnings. T2 + T5 launched in parallel (disjoint surfaces: astro.config.mjs + public/robots.txt vs package.json + public/cv/ + public/projects/).
L14 — T2 completed (worker mxqinlt9-7-tuql): astro.config.mjs +site https://migthy.dev +@astrojs/sitemap integration (3 added lines, i18n/vite untouched); public/robots.txt created. Build exit 0, 4 pages; dist/sitemap-index.xml + sitemap-0.xml list /, /cv/, /en/, /en/cv/ under migthy.dev (trailing-slash form is Astro default, matches hreflang); dist/robots.txt byte-identical; dist/index.html canonical/hreflang/og:url all migthy.dev — also confirms T1 at dist level. Parent spot check clean. Final rebuild still owed after T5 lands.
L15 — T5 completed (worker mxqinlwh-8-gsqi): motion removed from package.json (zero imports proven); both em-dash PDFs deleted from public/cv/ (zero references proven). public/projects/*.jpg (5 files) KEPT per the spec's zero-reference criterion: data modules use "/projects/<name>.jpg" keys and README.md:44-48 lists them, although rendering resolves via src/assets/projects imageMap (runtime-dead duplicates). Deferred follow-up: data-key refactor + README update to truly remove the duplicates. Parent final verification: pnpm install synced lockfile (exit 0), pnpm build exit 0 (4 pages), zero ngmigthy strings in dist HTML/XML/txt, canonical https://migthy.dev on all 4 pages, sitemap-index.xml + sitemap-0.xml + robots.txt present. Risk: none (requested SEO changes; deletions grep-proven unused; no unrequested shared behavior touched).
L16 — Work-unit commits on feat/visible-site-migthy-dev: T1=a79d26c, T4=a178f3d, T3+T5=e62769e, T2=352064f; C5 (this document) closes the feature. RDD assess per work-unit commit: all medium tier, reviewDue false (under_budget); writerSelfVerification stands — observed worker RED/GREEN plus parent spot checks and the final build; no independent verifier required (no Task Size high-risk item escalated). Pending user-facing follow-ups: regenerate CV PDFs (they embed the old netlify URL), Vercel deploy + DNS for migthy.dev, Google Search Console sitemap submission; deferred code follow-ups: public/projects duplicate removal (data keys + README), ES/EN data-module merge.