# gui: Guilherme's site

My résumé and the projects I've built, at **[gui-vendruscolo.github.io](https://gui-vendruscolo.github.io/)**.
English at `/`, Portuguese at `/pt/`.

## What's on it

- **Home**: a desktop with the liquid chrome "gui" wordmark, a projects window and a contact window.
- **Projects**: each page shows the project working instead of describing it.
  - *Tinta*, a Markdown editor for Windows: a small working copy of its editor, where the syntax hides outside the line being edited and a simulated outside program writes to the file, so the merge, the green highlight and the conflict banner can be tried in the browser.
  - *Procedural Texture Lab*, an Aseprite extension: seamless tiles to view alone or tiled, a before/after slider for the details it paints, and its palettes.
  - *Bbrenu portfolio*, a client site: a recording of it plus a tour of each section, with screenshots of the live site.
- **Résumé**: experience, skills, education and languages, with the PDF version.

## How it's built

- [Astro](https://astro.build), fully static. No framework runs in the browser: each interactive piece is a small TypeScript script in its own component.
- Projects are an Astro content collection, one Markdown file per language, checked against a schema (`src/content.config.ts`).
- Interface text lives in one dictionary per language (`src/i18n/ui.ts`). The site suggests the other language when the browser prefers it.
- Fonts are self-hosted through Fontsource.
- Project recordings play muted and only while on screen. With reduced motion they show a still frame and a play button.
- A GitHub Actions workflow builds and publishes the site on every push to `main`.

## Look

- Palette: ink `#0a0c33`, cobalt `#2236ff`, cream `#f2efe4`. Lilac, pink and cyan only inside chrome, stickers and halftone, never on text.
- Type: Unbounded for headings and labels, Schibsted Grotesk for reading, Kanit Black Italic and Pirata One inside the badges.
- Marks: `Wordmark.astro` (the liquid chrome "gui"), `BadgeRacing.astro` (header and résumé), `BadgeStar.astro` (404 page).
- Motion: twinkling sparkles and the wireframe globe in the background. Both stop when the system asks for reduced motion.
- Pixel art is shown with `image-rendering: pixelated` and only at whole-pixel scales.

## Working on it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then writes the site to dist/
```

| What | Where |
| --- | --- |
| Résumé (experience, skills, education, contact) | `src/data/resume.ts` |
| Projects, one Markdown file per language | `src/content/projects/en/*.md`, `src/content/projects/pt/*.md` |
| Interactive project pieces | `src/components/TintaDemo.astro`, `TextureLab.astro`, `BbrenuTour.astro` |
| Interface text (menus, buttons, headings) | `src/i18n/ui.ts` |
| Project images and recordings | `public/projects/<slug>/` |

A new project needs a file with the same name in both language folders. `draft: true` hides it everywhere until it is ready.

## Notes on the media

**Procedural Texture Lab images** were exported by the extension itself, from the procedural_lab working tree, and stay PNG.
`materials/` holds 128×128 tiles (seed 307) from `tests/material_samples.lua` and `tests/concrete_samples.lua`;
`details/` comes from `tools/fx_on_materials.lua`; `palettes/` holds 96×96 wood tiles (seed 7) from `tools/palettes_site.lua`.
Run them in Aseprite batch mode: `aseprite -b --script-param root=<procedural_lab> --script-param output=<folder> --script <script>`
(`fx_on_materials.lua` also takes `samples=<folder with materials/ and concrete/>`).

**Bbrenu recording**: `site.webm` and `site.mp4` are the screen recording cut to 30 fps at about 440 kb/s, two passes each
(VP9 and H.264). The size is untouched, so the pixel art stays sharp. The screenshots are 2× captures saved as lossless WebP next
to the original PNGs, with 320×200 thumbnails in `thumbs/`.

**LinkedIn banner**: `design/linkedin-banner.png` (and `linkedin-banner-sem-gui.png`, without the wordmark) is 3168×792, twice
LinkedIn's size. Its source is `design/linkedin-banner.astro`. To export it again, add a temporary page that renders it
(`<Banner />`, or `<Banner gui={false} />`), screenshot `http://localhost:4321/<page>/` with headless Chrome at 1584×396 and
device scale factor 2, then delete the page.
