# Theme Studio

**Visually customize OutSystems ODC theme tokens, preview them on real components in real time, and export production-ready CSS for ODC Studio.**

Theme Studio is a static React SPA (no backend) that lets designers and developers tailor an OutSystems UI theme — colors, typography, spacing, radius, shadows, app chrome — and see every change immediately on realistic demo screens built from the actual OutSystems component classes. Ideal for spinning up a branded client demo or a quick customization in minutes.

## What it does

- **Live preview on real OutSystems components.** The demo screens (a desktop CRM: dashboard, customers table, customer detail, new-record form) are built with genuine OutSystems UI classes (`.card`, `.table`, `.btn`, `.form-control`, `.tag`, `.timeline-item`, `.pagination`, …). Because those classes read the theme's `var(--token)` values, changing a token flows through the real cascade — the preview matches what ODC actually produces.
- **Essentials panel** for fast customization — theme colors, body/heading fonts, base font size, and structure presets (spacing, header size, border radius, shadow).
- **Advanced tabs** for deep control over every token: full color palettes (brand, semantic, neutral, extended), typography scale and weights, border/radius/shadow scales, spacing, and app-shell settings.
- **Typeface picker.** Choose a Body font and a Heading font. Since OutSystems has no font-family token, fonts are exported as direct element rules (`body { … }`, `h1–h6 { … }`) rather than CSS variables.
- **CSS export.** Copy or download either just your overrides (to paste into an existing theme's `:root`) or the full customized OutSystems UI stylesheet.
- **Persistent.** Your changes are saved to `localStorage`, so a session survives a refresh.

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev       # start the dev server (Vite) → http://localhost:5173
```

Other scripts:

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint      # eslint
```

## How to use it

1. **Start on the Essentials tab** (the default) for the common knobs:
   - **Theme colors** — Primary, Background, Header.
   - **Typography** — Body font, Heading font, base font size.
   - **Structure** — Spacing (Smaller / Normal / Larger), Header size, Border (None / Soft / Rounded), and a shadow toggle.
2. **Switch to the Advanced tabs** (Color, Typography, Style, Size & Space) to fine-tune any individual token. Changed tokens show a badge and a per-token reset.
3. **Watch the preview** update live on the demo screens as you edit. Use the screens to sanity-check contrast, spacing, and radius against real components.
4. **Export** when you're happy:
   - **Root only** — just the variables (and font rules) you changed; paste into your existing theme.
   - **Full theme** — the complete OutSystems UI stylesheet with your values baked in, for a fresh project.
   - Copy to clipboard or download the `.css`.

Everything you set in Essentials also appears in the Advanced tabs and the export, and vice-versa — they're two views over the same theme.

## Tech stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Zustand (persisted state) · shadcn/ui on `@base-ui/react` · `react-colorful`.

## Notes

- Exported CSS variable names match OutSystems UI exactly — no renamed or invented tokens — so the output drops straight into ODC Studio.
- The bundled `outsystems-ui.css` is OutSystems UI v2.25.0, used as the base stylesheet for the preview and full-theme export.
