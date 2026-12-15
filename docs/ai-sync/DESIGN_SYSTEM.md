# Design System: preserve, do not redesign

The site has an established look. Any change reuses what is already here. No redesign unless Arturo asks for one in writing.

Source of truth: `assets/css/site.css`. If this file and the CSS disagree, the CSS wins. Update this file to match.

## Colors (CSS variables in `:root`)

| Token | Value | Use |
|---|---|---|
| `--navy` | #2A3461 | Brand primary, headings, primary buttons, top bar, footer |
| `--navy-dk` | #1B2250 | Darker navy |
| `--blue` | #2DA8DD | Brand light blue, CTA band, accents |
| `--blue-dk` | #1E8FC2 | Links, hover on primary buttons, eyebrow text |
| `--blue-tint` | #DDF1FA | Tags, icon backgrounds |
| `--ink` | #1B2140 | Body text |
| `--muted` | #4B5675 | Secondary text |
| `--line` | #E1E6EF | Borders |
| `--bg` | #F6F8FB | Page background |
| `--gold` | #E8A317 | Review stars only |

No pink and no green anywhere.

## Typography

- Body: Manrope (fallback system-ui), line height 1.55.
- Headings h1 to h3: Montserrat 800, letter spacing -0.02em, navy.
- Sizes: h1 `clamp(34px,5.4vw,62px)`, h2 `clamp(28px,3.8vw,46px)`, h3 `clamp(19px,1.8vw,24px)`.
- Eyebrow: Montserrat 700, 13px, uppercase, letter spacing 0.3em.

## Components to reuse (class names)

- Layout: `.wrap` (max 1280px), `.section`, `.grid` with `.g2` to `.g5`, `.stack`, `.center`, `.white`, `.navy`.
- Cards: `.card` (radius 20px, 1px line border), `.photo-card`, `.price-card` (`.popular` gets a blue border), `.review-card`, `.mini`.
- Buttons: `.btn` (pill, min height 52px, weight 800) with `.btn-primary`, `.btn-ghost`, `.btn-light`, `.btn-outline-white`. Group with `.btns`.
- Other: `.tag`, `.eyebrow`, `.lead`, `.check`, `.stars`, `.plus-tax`, `.from-lbl`, `.price-note`, `.crumbs`, `.cta`, FAQ `details/summary`, `.mbar` (sticky mobile book bar).
- Header and footer: `.topbar`, `.nav` (sticky, logo `logo-transparent.png`), `.footer`. Copy them from an existing page; never rebuild them.

## Responsive breakpoints

1024px, 820px (mobile nav and sticky book bar), 620px and 560px. Every change is checked on mobile.

## Copy rules for site text

- Never use the long dash character anywhere on the site. Use commas, periods or colons.
- Prices always say "starting at" and "+ tax", with the small print about the starting apartment size.
- Say "deposit required", never the amount.
- Say "we bring all supplies", not "equipment".
- Never show the floor or apartment of the business address. Street address only.
- Public partner pages never show reward amounts or payout timing.
- Photos must be high resolution. Nothing that looks unprofessional.

## Updating a program page

Change only the text and logic that changed. Keep the same sections, components, spacing and animations.
