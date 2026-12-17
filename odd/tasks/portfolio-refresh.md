# Portfolio refresh (design directions + contact-form integrity)

Header: improve the existing Astro portfolio's design via a gentle-design canvas (3 directions), fix the contact form allowing empty submissions, and confirm the index header copy is correct. Design first; implementation of the chosen direction is a later decision.

## Specs
S1 — User: "solo hay que mejorar mi portfolio mi amor, podrias porfavor crearme el canvas?" → produce a design canvas with clearly different improvement directions for the existing portfolio (real content, project tokens), not production code yet.
S2 — User: "el otro dia mi hermana lo probo y pudo enviar un correo sin nada escrito XD revisa eso" → the contact form must reject empty/whitespace-only submissions (name, email, message) before any network call; valid submissions keep working (Web3Forms).
S3 — User: "revisa que mi header sea correcto de mi index sale mamita hermosa?" → verify the index hero/header copy is professional and correct (ES/EN); report actual strings.

## Tasks
T1 — Design system sync + canvas: design/system.md, design/system.html, design/portfolio-refresh/{01,02,03}-*.html + design.json (route: gentle-ai-worker ×3, parent sync/manifest).
T2 — Contact form validation fix + browser-verified RED/GREEN with fetch stub (route: parent inline, small).
T3 — Header copy verification ES/EN (route: parent inline, read-only).
T4 — IMPLEMENT CHOSEN: 02-terminal-harness.html (canvas handoff 2026-12-16; 01/03 are alternatives). Subtasks: T4a shell/tokens/i18n (global.css, Layout.astro, ui.ts) → T4b hero/about/experience panes (Intro/About/Experience) ∥ T4c projects/skills panes (Projects/Skills) ∥ T4d contact pane (Contact, keep e153295 validation) → T4e parent build+visual/keyboard verification+work-unit commits+assess. Artboard is visual spec, not verbatim HTML; tokens from design/system.md; CV pages stay print-professional (print CSS hides terminal chrome).

## Log
L4 — T4 implementation COMPLETE (terminal/harness): commits c291318 (shell+i18n), 48fd4d9 (styles), a710c8d (hero+pages), 59dfe82 (about/experience/footer/divider), 1783127 (projects SELECT+skills), b2964a1 (contact nano, validation e153295 preserved). Parent verification: pnpm build 4 pages exit 0; headless screenshots 1080/1280/1440 ES confirm title bar fits all six tabs; deterministic SELECT-mode harness 10/10 (enter/cycle/wrap/Enter/g/Esc/field+help guards); contact checker 22/22; ES/EN shell key parity 118/118 then +4 (T4f) +channel sublabels (T4g). Full-range assess 3fc5b10..b2964a1: medium, reviewDue false (under_budget); worker self-verification + parent checks stand. Canvas handoff reported implemented with previewUrl http://localhost:4322. Pushed to origin/main. Image decision: artboard 02 shows no thumbnails; imageMap imports dropped, asset files and data image keys untouched.
L1 — User (verbatim): "solo hay que mejorar mi portfolio mi amor, podrias porfavor crearme el canvas? y desde ya te digo amor, el otro dia mi hermana lo probo y pudo enviar un correo sin nada escrito XD revisa eso, revisa que mi header sea correcto de mi index sale mamita hermosa?"
L3 — Canvas handoff: owner chose design/portfolio-refresh/02-terminal-harness.html (Terminal / harness identity; tradeoff: memorable dev-native, weaker for non-technical readers). 01-editorial-case-studies and 03-material-bento remain alternatives. T14 truthfulness fixes (real WhatsApp number in 02, verbatim historical title in 01/02) applied before implementation. Handoff commits nothing; implementation commits follow ODD work-unit policy.
L2 — Diagnosis: Contact.astro form has novalidate AND the submit handler preventDefault + fetch without checkValidity → required attrs never enforced; whitespace-only message also passes required. Header copy verified: ES greeting "Hola, soy" + name gradient; EN "Hi, I'm" (src/i18n/ui.ts:15,97) — professional, correct.
