# How to Replace Your Information

All your **content** lives in `src/content/`:
- `site.ts` — name, role, contact, socials, summary
- `bio.ts` — headline, about, interests
- `skills.ts` — languages, security, cloud, tooling, standards
- `education.ts` — array of education entries
- `experience.ts` — array of work experiences (company, role, period, bullets)
- `certifications.ts` — array of certs
- `projects.ts` — array of projects with tags and links

Update the sample values and the UI will reflect it on next build.

All your **styling/theme** lives in `src/theme/`:
- `tokens.ts` — edit radii, shadows, and color palettes for **light** and **dark** themes
- `theme.ts` — theme helpers (`applyTheme`, `initTheme`) and localStorage handling
- `index.css` — Tailwind layers and component classes (e.g., `.card`, `.badge`)

## Common edits

- **Change your name/role** → `src/content/site.ts`
- **Add a new project** → push a new object into the array in `src/content/projects.ts`
- **Re-order sections** → open `src/App.tsx` and rearrange the `<...Section />` components
- **Change accent color** → `src/theme/tokens.ts` → `primary` in `light` and `dark`
- **Dark/light default** → first load respects system preference; persisted in `localStorage`

## Run and Build

```bash
npm install
npm run dev      # local
npm run build    # production build → dist/
npm run preview  # serves dist/ locally
```
