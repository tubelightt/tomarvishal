# Vishalverse

A personal site built as a solar system. Each planet is a section of the internet presence — work, writing, interests, contact. Built with Astro, deployed to GitHub Pages at [tomarvishal.dpdns.org](https://tomarvishal.dpdns.org).

---

## Run locally

```bash
npm install
npm run dev
```

Opens at `localhost:4321`.

---

## Add content

All pages live in `src/pages/`. Edit any `.astro` file directly, or create `.md` files inside `src/content/` and import them into the relevant page.

---

## Add photos

Drop image files into `public/assets/photos/`. The code already has `<!-- PHOTO: -->` comments marking every image slot — find the comment, update the `src` attribute to `/assets/photos/yourfile.jpg`. GIFs go in `public/assets/gifs/`.

---

## Deploy

Push to `main`. GitHub Actions builds and deploys automatically. Workflow config is at `.github/workflows/deploy.yml`. No manual steps needed after the first setup.

**First-time GitHub Pages setup (one-time):**
1. Go to repo Settings → Pages
2. Set source to **GitHub Actions**
3. The custom domain `tomarvishal.dpdns.org` is handled by `public/CNAME`

---

## Structure

```
src/
  pages/       ← all 8 planet pages + hidden pages
  components/  ← shared components (PlanetPage, ContentCard, etc.)
  layouts/     ← base layout
  content/     ← markdown content files (add here)
public/
  assets/
    photos/    ← drop images here
    gifs/      ← drop gifs here
  CNAME        ← custom domain
```
