# Rohrservice Basel — Website

## Overview
Conversion-optimierter One-Pager für **Rohrservice Basel**, Einzelfirma Inh. Thomas Fellmann.
Primäres Ziel: Anruf auslösen. Positionierung: persönlich, ehrliche Aufwandsabrechnung, kein Callcenter.

**Stack:** Astro 6 (static), TypeScript, scoped CSS per component. No UI frameworks.

```
npm run dev      # dev server (localhost:4321)
npm run build    # production build → dist/
npm run preview  # preview build locally
```

**Deployed:** Cloudflare Pages

---

## File structure
```
src/
  config.ts           # shared constants: PHONE, PHONE_HREF, EMAIL
  layouts/
    Layout.astro        # HTML shell: fonts, Schema.org, GTM + Consent Mode v2, CookieBanner
    LegalLayout.astro   # legal pages: back nav + footer, noindex meta
  pages/
    index.astro         # single-page site, all sections composed here
    impressum.astro
    datenschutz.astro
  components/
    Nav.astro           # sticky navy nav, business logo in white pill, desktop phone + call button
    Hero.astro          # navy gradient, 2-col grid, phone block, availability badge; Thomas photo (no blend)
    Services.astro      # Trust Strip — 4 stats in navy band (16 Jahre, 1000+, 5,0★, 30–60')
    Pricing.astro       # Why Us — 4 USP cards with emoji icons
    Process.astro       # Leistungen — 8 service cards, id="leistungen"
    Portfolio.astro     # Preise — pricing philosophy (3 cards: Nach Aufwand, Preisspanne, Kein Risiko), id="preise"
    Faq.astro           # Über Thomas — about section with photo, id="ueber"
    Bewertungen.astro   # Google reviews — 6 real cards, id="bewertungen"
    RohrFAQ.astro       # FAQ accordion — 6 questions, id="faq"
    Contact.astro       # Kontakt — dark navy section, big phone + form box, id="kontakt"
    Footer.astro        # 4-col footer: brand | contact | locations | hours
    CookieBanner.astro  # Fixed bottom bar, localStorage consent (key: rsb_consent), gtag update
  styles/
    global.css          # design tokens, base styles, .wrap, .section, buttons, form elements
functions/
  contact.ts            # Cloudflare Pages Function — POST /contact → Resend API
public/
  favicon.svg           # amber pipe motif SVG (Rohrservice Basel brand)
  logo-mark.svg         # same as favicon.svg — standalone mark
  logo.svg              # 248×44 horizontal lockup: mark + "Rohrservice Basel" wordmark
  favicon.ico
  robots.txt
  ablaufprofi-logo.webp          # 500×95px business logo (red/navy/black on white) — used in Nav white pill
  ablaufprofi/
    Ablauf-Profi-Fellmann.webp   # Thomas thumbs up, white background — used in Hero
    Ablauf-Profi-Fellmann-2.webp # Thomas holding pipes, white background — used in Faq (about section)
```

---

## Design tokens (v2)
```css
--navy:    #1d3461   /* primary brand blue */
--navy-d:  #152546   /* darker navy — footer, sticky bar */
--blue:    #2563a8   /* mid blue — eyebrows, checkmarks */
--accent:  #e8a020   /* amber — CTAs, numbers, highlights */
--bg:      #ffffff
--bg2:     #f4f6f9   /* section-alt background */
--bg3:     #eef1f7   /* icon backgrounds */
--text:    #1a1a1a
--text2:   #444444
--text3:   #666666
--border:  #dce2ea
--radius:  6px
--shadow:  0 2px 10px rgba(0,0,0,0.08)
--gutter:  clamp(16px, 5vw, 48px)
```

Max content width: 1100px via `.wrap`
Section padding: `clamp(48px, 7vw, 88px) 0`
Fonts: Source Serif 4 (headings), Source Sans 3 (body)

---

## Shared config (`src/config.ts`)
```ts
export const PHONE      = '+41 764 17 12 98';
export const PHONE_HREF = 'tel:+41764171298';
export const EMAIL      = 'info@rohrservice-basel.ch';
```
All components that display phone/email import from here.

---

## Section order (index.astro)
1. Nav (sticky)
2. Hero — #top
3. Trust Strip (Services.astro) — no section anchor
4. Why Us (Pricing.astro) — no section anchor
5. Leistungen (Process.astro) — #leistungen
6. Preise (Portfolio.astro) — #preise
7. Über Thomas (Faq.astro) — #ueber
8. Bewertungen (Bewertungen.astro) — #bewertungen
9. FAQ (RohrFAQ.astro) — #faq
10. Kontakt (Contact.astro) — #kontakt
11. Footer

Note: StickyCallBar removed — sticky nav already present, no need for both.

---

## Astro conventions
- **`global.css` lives in `Layout.astro`** — moving it breaks styles on any page using LegalLayout.
- **`LegalLayout.astro` wraps `Layout.astro`** — no own `<html>` shell.
- **TypeScript globals live in `src/env.d.ts`** — extend `Window` there, no `as any`.
- **Run `npm run build` after any layout, CSS, or config change.**

---

## Form backend (`functions/contact.ts`)
Cloudflare Pages Function. POST to `/contact`.

Spam protection: honeypot `_hp` field only.
Fields: `name` (required), `tel` (required), `plz` (optional), `problem` (select), `text` (optional).
Thomas calls back — no email from user side required.

**Env vars** (Cloudflare Pages → Settings → Environment variables):
| Variable | Scope | Value |
|---|---|---|
| `PUBLIC_GTM_ID` | Build | `GTM-XXXXXXX` |
| `RESEND_API_KEY` | Runtime | `re_...` from resend.com |
| `CONTACT_TO` | Runtime | `info@rohrservice-basel.ch` |
| `CONTACT_FROM` | Runtime | `forms@rohrservice-basel.ch` (verified Resend domain) |

Local dev: `.env` for build vars, `.dev.vars` for runtime vars (both gitignored).

---

## Tracking (GTM + GA4 + Consent Mode v2)
Consent key: `rsb_consent` in localStorage.

### Consent defaults (Layout.astro, runs before GTM)
- EEA + UK + CH: all denied, `wait_for_update: 500`
- All other regions: all granted

### GTM tags to configure
1. **GA4 Configuration** — trigger: Consent Initialization - All Pages
2. **GA4 Event: generate_lead** — trigger: Custom Event `form_submit_success`

---

## SEO
Schema.org `Plumber` markup in Layout.astro with real phone, email, addresses, and aggregateRating.
Sitemap auto-generated by `@astrojs/sitemap` covering `/`, `/impressum`, `/datenschutz`.

---

## Business details
- **Legal name:** Rohrservice Basel
- **Inhaber:** Thomas Fellmann
- **Unternehmensform:** Einzelfirma, seit 2012
- **Standorte:** Kieshübelweg 1, 4130 Rheinfelden · Farnsburgerstrasse 8, 4132 Muttenz
- **Email:** info@rohrservice-basel.ch
- **Phone:** +41 764 17 12 98
- **Einsatzgebiet:** Basel-Stadt, Basel-Landschaft, Fricktal
- **Öffnungszeiten:** Mo–Fr 07–18 Uhr, Sa 08–17 Uhr, 24h Notdienst

---

## Photo notes
- **Hero** (`Ablauf-Profi-Fellmann.webp`): white-background cutout on navy. `mix-blend-mode: multiply` removed — photo renders as a floating card with `border-radius: 10px; box-shadow`. Google review badge (`.hero-badge-float`) is shown on all screen sizes.
- **About** (`Ablauf-Profi-Fellmann-2.webp`): white-background cutout on `--bg2` (#f4f6f9). `mix-blend-mode: multiply` kept — imperceptible on near-white background, cleanly removes white bg.
- Do NOT add `mix-blend-mode: multiply` to photos on dark/navy backgrounds — multiplying against navy (#1d3461 ≈ 0.11 per channel) crushes the image nearly to black.

## Nav logo
Business logo (`ablaufprofi-logo.webp`, 500×95px) has red/navy text on white — unsuitable directly on dark nav. Wrapped in a white pill: `background: #fff; border-radius: 5px; padding: 7px 12px`. Image sized to `width: 128px; height: auto` (renders ~128×24px). Do not use `height: auto; width: auto` — the 500px source width will break the nav layout.

## Preise section (Portfolio.astro)
No price table — Thomas bills by effort, not fixed rates. Section shows pricing philosophy as 3 cards (Nach Aufwand ⏱️, Preisspanne vorab 💬, Kein Risiko 🛡️) + a CTA strip. Uses `class="section"` (white bg) to maintain alternating section rhythm between adjacent `section-alt` gray sections.

## TODO
1. **Resend domain** — verify `rohrservice-basel.ch` as sending domain in Resend dashboard
2. **Google Ads** — add Ads conversion tag in GTM triggered by `form_submit_success`
3. **Review count** — update `reviewCount` in Layout.astro Schema.org when review count changes
