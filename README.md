# AnhEcdotes

Quang Anh Bui’s portfolio brings together photography, engineering projects and community work. Astro builds four static pages. TypeScript handles the menu, introduction player and photo viewer.

## Run locally

Use Node.js 24 and npm. From the repository root, run these commands and open the address printed by Astro.

```sh
npm ci
npm run dev
```

## Check and preview

```sh
npm run check
npm run build
npm run preview
```

The check runs `@astrojs/check` with strict TypeScript settings. The build writes the site to `dist/`. The preview serves that build. Run the build again after edits to refresh the preview.

## Edit the site

| Chapter | Source | Public path |
| --- | --- | --- |
| Prelude | [index.astro](src/pages/index.astro) | `/index.html` |
| Kinetic | [engineering.astro](src/pages/engineering.astro) | `/engineering.html` |
| Elysian | [gallery.astro](src/pages/gallery.astro) | `/gallery.html` |
| Sentient | [volunteer.astro](src/pages/volunteer.astro) | `/volunteer.html` |

- [chapters.ts](src/chapters.ts) supplies the navigation, cover images, subtitles and next-page links.
- [Portfolio.astro](src/layouts/Portfolio.astro) defines the shared page layout. [Components](src/components/) handle the menu, footer, chapter cards and photo viewer.
- [Scripts](src/scripts/) contain the browser interactions. [Styles](src/styles/) contain shared CSS and chapter layouts.
- Add photos and clips to [public/assets](public/assets/). For example, reference `public/assets/images/gallery/love/10.JPG` as `/assets/images/gallery/love/10.JPG`. Preserve capitalization.

## Deploy

[vercel.json](vercel.json) specifies `npm run build` and the `dist` output folder. [astro.config.mjs](astro.config.mjs) keeps the existing HTML filenames. Check the four pages, mobile menu, gallery controls and videos before merging.

## Photography and game previews

The Astro build generates responsive WebP prints in dist/prints and moves the index of older MP4 files to the front for streaming. Originals in public/assets are untouched. Run `node scripts/check.mjs` after building to check links and media. Preview the production build for responsive images.

Project entries live in src/projects.ts. Kinetic includes a Java 21 build of Penguin Jetstream and a silent gameplay capture with simulated controls. To refresh it, run `sh package.sh` in the game repo and copy the resulting JAR into public/. The local Inter and Cormorant Garamond subsets have licenses in public/fonts.
