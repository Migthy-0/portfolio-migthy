# Design system — portfolio-migthy (synced from source)

Source: src/styles/global.css (only source present). Synced 2026-12-16. Artboards must use system font stacks (no external fonts/CDNs); declared webfonts are recorded for production only.

## Colors (light, :root)
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| `--color-accent` | `#7c3aed` | primary actions, links, highlights | src/styles/global.css |
| `--color-accent-light` | `#a78bfa` | hover borders, tag text | src/styles/global.css |
| `--color-accent-10` | `rgba(124, 58, 237, 0.1)` | tinted backgrounds, focus ring | src/styles/global.css |
| `--color-accent-20` | `rgba(124, 58, 237, 0.2)` | tag borders | src/styles/global.css |
| `--color-bg` | `#f8fafc` | page background | src/styles/global.css |
| `--color-surface` | `#ffffff` | cards | src/styles/global.css |
| `--color-surface-2` | `#f1f5f9` | inputs, secondary surfaces | src/styles/global.css |
| `--color-text` | `#0f172a` | body text | src/styles/global.css |
| `--color-text-muted` | `#64748b` | secondary text | src/styles/global.css |
| `--color-border` | `#e2e8f0` | card/input borders | src/styles/global.css |

## Colors (dark, .dark)
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| `--color-bg` | `#0f0f14` | page background | src/styles/global.css |
| `--color-surface` | `#1a1a24` | cards | src/styles/global.css |
| `--color-surface-2` | `#22222f` | inputs | src/styles/global.css |
| `--color-text` | `#f1f5f9` | body text | src/styles/global.css |
| `--color-text-muted` | `#94a3b8` | secondary text | src/styles/global.css |
| `--color-border` | `#2d2d3d` | borders | src/styles/global.css |

## Typography
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| `--font-sans` | `"DM Sans", sans-serif` | body/headings (production webfont) | src/styles/global.css |
| `--font-mono` | `"JetBrains Mono", monospace` | tags, terminal accents (production webfont) | src/styles/global.css |
Artboard fallback stacks: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.
Scale in use: hero text-5xl→7xl bold; section title text-3xl→4xl bold; subtitle base; body base; tags xs.

## Spacing / radius
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| section container | `max-w-5xl mx-auto px-6 py-24` | section rhythm | src/styles/global.css |
| card radius | `rounded-2xl` (1rem) | cards | src/styles/global.css |
| button radius | `rounded-xl` (0.75rem) | buttons/inputs | src/styles/global.css |
| tag radius | `rounded-full` | tags | src/styles/global.css |
| card padding | `p-6` (1.5rem) | cards | src/styles/global.css |

## Shadows
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| card hover | `0 12px 40px -10px rgba(124, 58, 237, 0.15)` | card lift | src/styles/global.css |
| btn hover | `0 8px 24px -8px rgba(124, 58, 237, 0.5)` | primary button | src/styles/global.css |
| wa float | `0 4px 20px rgba(37, 211, 102, 0.4)` | WhatsApp float (#25d366) | src/styles/global.css |

## Motion
| Token | Value | Usage | Source |
| --- | --- | --- | --- |
| `--animate-fade-in` | `fadeIn 0.6s ease forwards` | entrance | src/styles/global.css |
| `--animate-slide-up` | `slideUp 0.6s ease forwards` (translateY 40px→0) | entrance | src/styles/global.css |
| `--animate-slide-in-left` | `slideInLeft 0.6s ease forwards` (translateX -40px→0) | entrance | src/styles/global.css |
| `--animate-float` | `float 6s ease-in-out infinite` (±12px) | decorative | src/styles/global.css |
| `--animate-blink` | `blink 1.2s step-end infinite` | typing caret | src/styles/global.css |
| reveal | `opacity/transform 0.6s ease` on .visible | scroll reveal | src/styles/global.css |
| theme transition | `background-color/color 0.3s ease` | dark toggle | src/styles/global.css |
Reduced motion: not declared in source; artboards MUST honor prefers-reduced-motion (disable float/blink/reveal transforms).

## Component rules
- card: surface bg, 1px border, rounded-2xl, p-6; hover border accent-light + translateY(-4px) + shadow.
- btn-primary: accent bg, white text, rounded-xl, px-6 py-3; hover accent-dark #5b21b6 + lift.
- btn-outline: 1.5px accent border, accent text, transparent; hover tint 0.08.
- tag: accent-10 bg, accent-light text, accent-20 border, rounded-full, xs.
- gradient-text: linear-gradient(135deg, accent, #ec4899) clipped to text (hero name, skill bars).
- nav-link: muted → accent on hover/active with underline grow.
- WhatsApp float: #25d366 circle bottom-right (keep in directions; it is his real contact channel).
