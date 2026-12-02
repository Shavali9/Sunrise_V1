# Sunrise Group of Hospitals: Editorial Authority landing page

Standalone copy of the corporate landing page (concept 03, "Editorial Authority").
Vite + React 19 + TypeScript + Tailwind v4 + Motion + Phosphor Icons.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build, output: dist/index.html (single self-contained file)
npm run preview
```

## Layout

- `src/EditorialLanding.tsx`: the whole page (14 sections, client-supplied copy)
- `src/EditorialHeader.tsx`, `src/shell.tsx`: header, mobile menu, footer, mobile action bar
- `src/SplineKnot.tsx`, `src/BeadHelix.tsx`: 3D panel in the infrastructure section (Spline scene from CDN, three.js fallback)
- `src/index.css`: Tailwind theme tokens (Sunrise yellow, peacock, ink) and the scroll/hover motion rules
- `src/data.ts`, `src/content.ts`: hospital list, phone numbers, image helper
- `public/images/`: photography used by the page (stock, illustrative)

## Notes

- Fonts: Nexa from the Adobe Fonts kit linked in `index.html`; Manjari from Google Fonts. Both need internet.
- Internal links (`#/hospitals`, `#/doctors`, `#/about/...`) are placeholders. Inner pages are not part of this package. Edit `src/router.tsx` or the `to=` props to point at real URLs.
- Motion respects `prefers-reduced-motion`.
- Open points for the client: 300+ doctors vs 240/250 elsewhere, milestone dates, NMC sign-off on "robotic-assisted" wording.
