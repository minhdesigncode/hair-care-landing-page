# Glow & Shine — Hair Care Landing Page

Static landing page (HTML/CSS/JS, no build step) implemented from the Figma file
*Hair Care Product – Landing Page (Community)*, frame `landingPage` (1520px desktop).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

GitHub Pages → Settings → Pages → Source: `main` branch, `/ (root)`.

## Implementation notes / decisions not in Figma

- **Fonts:** Mitera and Dahlia self-hosted from the supplied files (check webfont licences before public launch); Lexend under OFL. Lexend is used as in Figma.
- **Container:** feature rows normalised to one 1292px container (Figma had 1310 / 1292 / 1191px with 105 / 114px left edges). The "Why our products" block keeps its intentional 1191px inset.
- **Vertical rhythm:** feature rows use 88px gaps; 128px before and after the group (Figma had 128 / 88 / 88 / 121px). The 7px cream gap between *Our Origin* and the footer was removed.
- **Responsive (proposed):** hero stacks below 1100px; below 768px the "Why Our Products" tab becomes a horizontal label and feature rows stack image-first.
- **Hamburger:** opens a left drawer with the footer links (no open state in Figma).
- **Typo fixed:** stray `"` at the end of "…High-Quality Products".
- **Open items:** FAQ, cart, account and *Explore More* have no destination in the design yet (`href="#"`).
