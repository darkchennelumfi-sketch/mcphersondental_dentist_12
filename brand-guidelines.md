# John McPherson Dental — Brand & Design Manual

## Direction

**Alpine calm, clinical confidence.** The old site is a Divi template in burgundy and blue. The new identity moves to a deep evergreen, warm ivory and a copper accent — the colors of a Wyoming evening — paired with editorial serif headlines and a clean geometric sans. The result should feel established, human and quietly premium: a hometown practice with city-level craft.

## Brand pillars

1. **At ease** — generous spacing, soft surfaces, no visual noise.
2. **Evidence-led** — precise typography, factual content, clear next steps.
3. **Rooted in Laramie** — alpine palette, natural textures, local language.
4. **Human** — real patient words, warm photography, direct contact routes.

## Logo

- Wordmark: **John McPherson** in Fraunces 600, **DENTAL** in Manrope 700 with 0.28em tracking.
- Mark: rounded evergreen square containing a simple tooth/arch glyph in ivory and copper.
- Clear space: at least the height of the mark on every side.
- The original white logo is kept for dark surfaces (footer) where it reads correctly.

## Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| `pine-950` | `#07231D` | Darkest surfaces, footer |
| `pine-900` | `#0B3128` | Primary text, buttons |
| `pine-800` | `#12483B` | Hover / deep panels |
| `pine-600` | `#2F6B59` | Secondary text on light |
| `sage-300` | `#B9D0C2` | Soft borders, illustration |
| `sage-100` | `#E6EFE8` | Tinted sections |
| `ivory-50` | `#FBF8F2` | Page background |
| `ivory-100` | `#F3EDE1` | Cards, top bar |
| `copper-500` | `#B86B43` | Accent, eyebrows, focus ring |
| `copper-600` | `#95502E` | Accent text on ivory (AA) |
| `ink-900` | `#18211E` | Body text |
| `ink-500` | `#5C6A64` | Muted text |

Contrast rules: ivory on pine-900; pine-900 on ivory; copper-600 for small text on ivory; copper-500 only for large text or decorative marks. Never place body copy on a photo without a scrim.

## Typography

- **Display:** Fraunces (variable, 300–700), optical sizing on. H1 clamp(2.6rem, 6vw, 5.2rem), line-height 0.98–1.05, letter-spacing -0.03em.
- **Text/UI:** Manrope (variable, 300–800). Body 16–18px, line-height 1.65. Eyebrows 12px uppercase, 0.22em tracking.
- One display + one text family only. No third family.

## Layout & spacing

- 12-column fluid grid, max width 1240px, gutters 20px mobile / 32px desktop.
- Section rhythm: 72px mobile, 112px desktop, with occasional full-bleed bands.
- Radii: 14px controls, 24px cards, 32–40px feature panels, 999px pills.
- Borders: 1px sage/12% instead of heavy shadows. Shadows are soft and pine-tinted.

## Surfaces & signature techniques

- Glass header: `backdrop-blur(16px)` on ivory/80, hairline sage border.
- Gradient mesh: radial pine/sage/copper washes at low opacity behind hero and CTA bands.
- Grain: inline SVG fractal-noise data URI at 3–4% opacity on dark bands.
- Arched photography frames with copper hairlines.
- Buttons: solid pine, soft copper glow on hover, 150–250ms ease-out.
- Cards: ivory surface, 1px border, lift 2–4px on hover.

## Motion

- Page entrance: fade + 12px rise, 500ms.
- Scroll reveals: stagger 100ms, once, threshold 0.2.
- Hover: 150–250ms; accordion 250ms; carousel 500ms.
- Every transition checks `prefers-reduced-motion: reduce` and renders without movement.
- No continuous parallax; threshold-based only.

## Components

- `Button` (CVA variants: primary, copper, outline, ghost, link), `Badge`, `Card`, `Accordion`, `Dialog`, `Input`, `Textarea`, `Label`, `RadioGroup`.
- Interactive replacements: service filter, testimonial carousel, FAQ accordion, office lightbox, animated authentic counters, education search, multi-step appointment form, contact form with Zod validation.

## Content rules

- Business facts are fixed: John McPherson Dental · (307) 742-2328 · mcphersondental@gmail.com · 1255 N. 15th Street, Laramie, Wyoming · Open Mon-Fri, 8-12 and 1-5 · practicing since 2004 · Delta Dental Insurance.
- Never invent clinicians, credentials, prices, timelines, awards, technologies or guarantees.
- Testimonials and FAQ answers stay verbatim.
- Extra routes may only recombine documented content (FAQ, insurance, appointment, education).
