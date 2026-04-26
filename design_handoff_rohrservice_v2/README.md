# Handoff: Rohrservice Basel v2 — Conversion-Landingpage

## Overview

One-Pager-Landingpage für **Rohrservice Basel**, Einzelfirma von Thomas Fellmann, Basel. Ziel: Telefon klingeln lassen. Positionierung: ehrlicher lokaler Handwerker, faire Aufwandsabrechnung, kein Callcenter.

## Über die Design-Datei

Die Datei `Rohrservice Basel v2.html` ist ein **High-Fidelity HTML-Prototyp** — finale Farben, Typografie, Abstände und alle Interaktionen sind implementiert. Sie ist **keine Produktions-Vorlage zum direkten Deployment**, sondern eine präzise Designreferenz.

**Empfohlener Stack für Produktion:** Statisches HTML/CSS (kein Framework nötig) oder Astro. Das Design ist bewusst framework-frei gehalten — ein Entwickler kann die CSS-Tokens und Markup-Struktur 1:1 übernehmen.

## Fidelity

**High-fidelity.** Pixel-genaue Vorlage. 1:1 nachbauen.

---

## Seitenstruktur

| Sektion | ID | Inhalt |
|---|---|---|
| Navigation | — | Sticky, Navy, Logo + Links + Telefon-Button |
| Hero | `#top` | Headline, Telefonnummer gross, CTA-Buttons, Foto-PH, Floating-Badge |
| Trust Strip | — | 4 Kennzahlen (16 J., 1000+, 5,0★, 30–60') |
| Warum wir | — | 4 USP-Cards (Kein Callcenter, Preisspanne vorab, Sauber, Schnell) |
| Leistungen | `#leistungen` | 8 Service-Cards in Auto-Grid |
| Preise | `#preise` | Tabelle mit Spannen + Garantie-Hinweis |
| Über Thomas | `#ueber` | Foto-PH + Text + Checkpoints + Zitat |
| Bewertungen | `#bewertungen` | 6 echte Google-Reviews |
| FAQ | `#faq` | 6 Akkordeon-Fragen |
| Kontakt | `#kontakt` | Dunkel-Sektion: grosse Telefonnummer + Rückruf-Formular |
| Footer | — | 4 Spalten: Firma, Kontakt, Standorte, Öffnungszeiten |
| Sticky Bar | — | Mobile-only, fixed bottom, Anruf-CTA |

---

## Design Tokens

### Farben

```css
--navy:    #1d3461;   /* Hauptfarbe: Nav, Headings, Buttons */
--navy-d:  #152546;   /* Dunkleres Navy: Hero-Gradient, Footer */
--blue:    #2563a8;   /* Eyebrow-Labels, Links */
--accent:  #e8a020;   /* Amber: CTAs, Sterne, Telefonnummer, Highlights */
--bg:      #ffffff;
--bg2:     #f4f6f9;   /* Alternativer Hintergrund */
--bg3:     #eef1f7;   /* USP-Icon-Hintergrund */
--text:    #1a1a1a;
--text2:   #444444;
--text3:   #666666;
--border:  #dce2ea;
--radius:  6px;
--shadow:  0 2px 10px rgba(0,0,0,0.08);
--gutter:  clamp(16px, 5vw, 48px);
```

### Typografie

```
Headlines: 'Source Serif 4', Georgia, serif — Gewicht 600/700
Body:      'Source Sans 3', system-ui, sans-serif — Gewicht 400/500/600/700
```

Google Fonts Import:
```
https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&family=Source+Serif+4:ital,wght@0,600;0,700;1,600&display=swap
```

**Typskala:**

| Element | Grösse | Gewicht | Schriftart |
|---|---|---|---|
| h1 | clamp(30px, 4.5vw, 52px) | 700 | Source Serif 4 |
| h2 | clamp(24px, 3vw, 36px) | 700 | Source Serif 4 |
| h3 | 20px | 600 | Source Serif 4 |
| Body | 17px | 400 | Source Sans 3 |
| Eyebrow | 12px, uppercase, ls 0.1em | 700 | Source Sans 3 |
| Telefon (Nav) | 18px | 700 | Source Sans 3 |
| Telefon (Hero) | clamp(28px, 3.8vw, 44px) | 700 | Source Sans 3 |
| Preis-Tabelle | 17px | 700 | Source Sans 3 |

### Border Radius
- Standard: `6px` (var(--radius)) — auf Karten, Buttons, Inputs, Formulare
- Buttons: `6px` (nicht vollrund — bewusst klassisch)
- Badges/Pills: `999px` (nur Hero-Badge, Nav-Badge)

### Schatten
- Cards: `0 2px 10px rgba(0,0,0,0.08)`
- Floating Badge: `0 4px 20px rgba(0,0,0,0.15)`
- Formular-Box: `0 4px 24px rgba(0,0,0,0.15)`

---

## Komponenten im Detail

### Navigation
- `position: sticky; top: 0; z-index: 100`
- Hintergrund: `var(--navy)`, immer sichtbar (kein Scroll-Effekt)
- Höhe: 66px
- Links: `rgba(255,255,255,0.8)` → Hover: `#fff`
- Telefon: Amber-Farbe mit Telefon-Icon
- Mobile (≤800px): Links ausgeblendet; nur Logo + Anruf-Button sichtbar

### Hero
- Hintergrund: `linear-gradient(135deg, #152546 0%, #1d3461 55%, #2a4a7a 100%)`
- Grid: 2 Spalten (1.15fr / 0.85fr) → 1 Spalte auf Mobile
- Foto-Seite auf Mobile: `display: none`
- Phone-Block: `background: rgba(255,255,255,0.08)`, `border: 1px solid rgba(255,255,255,0.15)`
- Floating Badge: weisser Card, `position: absolute; bottom: -16px`, Box-Shadow
- Online-Dot: `#4ade80` mit `box-shadow: 0 0 0 3px rgba(74,222,128,0.25)`

### Trust Strip
- `background: var(--navy)`, `padding: 28px 0`
- 4 Spalten: `repeat(auto-fit, minmax(160px, 1fr))`
- Zahl: Source Serif 4, clamp(28px, 3.5vw, 40px), Farbe: `var(--accent)`

### USP Cards
- Weisser Hintergrund, Border `var(--border)`, BorderRadius `var(--radius)`
- Icon-Box: 44×44px, `background: var(--bg3)`, BorderRadius `var(--radius)`
- Flex-Layout: Icon links, Text rechts

### Service Cards
- `border-top: 3px solid var(--navy)` — wichtigste visuelle Eigenschaft
- Kein Bild (Prototyp hat bewusst keinen Bild-Platzhalter)
- Tag-Badge: `background: var(--accent)`, 11px, uppercase

### Preise-Tabelle
- `<table>`, `border-collapse: collapse`
- `thead`: `background: var(--navy); color: #fff`
- Zebrastreifen: gerade Zeilen `background: var(--bg2)`
- Preis-Spalte: `font-weight: 700; color: var(--navy); font-size: 17px`
- Garantie-Note darunter: `background: var(--bg2)`, mit `ℹ️`-Prefix

### Über Thomas (About)
- 2 Spalten: 0.85fr Foto / 1.15fr Text → 1 Spalte auf Mobile
- Foto: Aspect-Ratio 3/4, gestrichelter Border, `background: var(--bg3)`
- Zitat: `border-left: 3px solid var(--accent)`, `background: var(--bg2)`, italic

### Review Cards
- 3×2 Grid: `repeat(auto-fit, minmax(min(100%, 280px), 1fr))`
- Sterne: `color: var(--accent); font-size: 17px`
- Text: italic, `color: var(--text2)`

### FAQ Akkordeon
- Items: Border + BorderRadius, einfacher Toggle
- Pfeil: `▾`, rotiert 180° bei `open`-Klasse
- JavaScript: `toggleFAQ()` — schliesst andere Items beim Öffnen

### Kontaktsektion
- `background: var(--navy); color: #fff`
- Grosse Telefonnummer: `color: var(--accent)`, clamp(28px, 4vw, 42px)
- Formular-Box: weisser Card, `box-shadow: 0 4px 24px rgba(0,0,0,0.15)`
- Formular hat Success-State (ID `form-success`, default `display:none`)

### Sticky Bar (Mobile only)
- `display: none` auf Desktop, `display: flex` auf Mobile (≤800px)
- `position: fixed; bottom: 0`, `background: var(--navy-d)`
- `border-top: 2px solid var(--accent)`
- Body bekommt `padding-bottom: 72px` damit Inhalt nicht verdeckt wird

---

## Interaktionen

| Element | Verhalten |
|---|---|
| Nav-Links | Smooth-Scroll zu Anker-ID |
| Alle `tel:` Links | Click-to-Call |
| FAQ-Items | Toggle open/close, andere Items schliessen sich |
| Formular Submit | Validierung (Name + Tel required), Success-State einblenden |
| Tweaks-Panel | Akzentfarbe wechseln, Sticky Bar toggle, Preise toggle |
| Buttons Hover | `background` leicht dunkler |

---

## Responsive Breakpoints

| Breakpoint | Änderungen |
|---|---|
| `≤ 800px` | Hero, About, Kontakt → 1 Spalte; Nav-Links ausgeblendet; Sticky Bar eingeblendet; Hero-Foto ausgeblendet; `body { padding-bottom: 72px }` |
| `≤ 640px` | Nav-Telefonnummer ausgeblendet |
| Auto-Fit Grids | Services, Trust, Reviews, Footer passen sich automatisch an |

---

## Inhaltliche Platzhalter (zu ersetzen)

| Was | Platzhalter | Echtwert |
|---|---|---|
| Foto Thomas (Hero) | Dashed Placeholder | Foto Thomas am Fahrzeug |
| Foto Thomas (About) | Dashed Placeholder | Foto Thomas in Arbeitskleidung |
| E-Mail | info@rohrservice-basel.ch | Echte E-Mail-Adresse |
| Preisspannen | CHF 180–280 etc. | Mit Thomas abstimmen |
| MwSt-Nr. | — | Falls steuerpflichtig: eintragen |
| Formular Backend | Frontend-only | Netlify Forms / Formspree / eigenes Backend |

---

## Kontaktdaten (bereits eingetragen)

```
Telefon:   +41 764 17 12 98
Adresse 1: Kieshübelweg 1, CH-4130 Rheinfelden
Adresse 2: Farnsburgerstrasse 8, CH-4132 Muttenz
Gegründet: 1. Juli 2012
Region:    BS / BL / Fricktal (AG)
```

---

## Formular-Backend Empfehlungen

Das Formular ist frontend-only. Für Produktion:
- **Netlify Forms** — kostenlos, kein Code, einfach `netlify`-Attribut auf `<form>`
- **Formspree** — ebenfalls einfach, 50 Submissions/Monat gratis
- **Make/Zapier Webhook** → E-Mail direkt an Thomas

Felder: `name`, `plz`, `tel`, `problem` (Select), `beschreibung` (optional)

---

## SEO (empfohlen ergänzen)

```html
<!-- Schema.org LocalBusiness -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Plumber",
  "name": "Rohrservice Basel",
  "founder": { "@type": "Person", "name": "Thomas Fellmann" },
  "telephone": "+41764171298",
  "address": [
    { "@type": "PostalAddress", "streetAddress": "Kieshübelweg 1", "postalCode": "4130", "addressLocality": "Rheinfelden" },
    { "@type": "PostalAddress", "streetAddress": "Farnsburgerstrasse 8", "postalCode": "4132", "addressLocality": "Muttenz" }
  ],
  "areaServed": ["Basel-Stadt", "Basel-Landschaft", "Fricktal"],
  "openingHours": ["Mo-Fr 07:00-18:00", "Sa 08:00-17:00"],
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5.0", "reviewCount": "15" }
}
</script>
```

---

## Dateien in diesem Paket

| Datei | Inhalt |
|---|---|
| `Rohrservice Basel v2.html` | **Einzige Datei** — alles HTML, CSS und JS inline, keine Dependencies ausser Google Fonts |
| `README.md` | Diese Dokumentation |

Der Prototyp ist bewusst als **Single-File ohne Build-Step** gehalten — einfach im Browser öffnen.
