# gui: Guilherme's site

Résumé and project showcase. Static, built with [Astro](https://astro.build), served by GitHub Pages.
English at `/`, Portuguese at `/pt/`.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then writes the site to dist/
```

## Where the content lives

| What | File |
| --- | --- |
| Résumé (experience, skills, education, contact) | `src/data/resume.ts` |
| Projects, one Markdown file per language | `src/content/projects/en/*.md`, `src/content/projects/pt/*.md` |
| Interface text (menus, buttons, headings) | `src/i18n/ui.ts` |

Everything in `[square brackets]` is a placeholder. A new project needs a file with the same name in both
language folders; it shows up on the home page, the projects page and the desktop icons.

## Look

- Palette: ink `#0a0c33`, cobalt `#2236ff`, cream `#f2efe4`. Lilac, pink and cyan only inside chrome, stickers and halftone, never on text.
- Type: Unbounded for headings and labels, Schibsted Grotesk for reading, Kanit Black Italic and Pirata One inside the badges. All self-hosted through Fontsource.
- Marks: `Wordmark.astro` (liquid chrome "gui"), `BadgeRacing.astro` (primary badge, header and résumé), `BadgeStar.astro` (secondary badge, footer and 404).
- Motion: twinkling sparkles and the wireframe globe in the background. Both stop when the system asks for reduced motion.

## Publish on GitHub Pages

1. Create a repository and push this folder to its `main` branch.
   Name it `<your-user>.github.io` to have the site at `https://<your-user>.github.io/`; any other name puts it at `https://<your-user>.github.io/<repository>/`.
2. In the repository, open Settings › Pages and set Source to **GitHub Actions**.
3. Every push to `main` builds and publishes through `.github/workflows/deploy.yml`, which works out the address on its own.

## Procedural Texture Lab images

Everything in `public/projects/texture-lab/` was exported by the extension itself, from the procedural_lab working tree.

- `materials/`: 128×128 tiles, seed 307, copied from the output of `tests/material_samples.lua` and `tests/concrete_samples.lua`.
- `details/`: an effect over a material tile, from `tools/fx_on_materials.lua`. It reads the material samples above.
- `palettes/`: 96×96 wood tiles, seed 7, one per palette, from `tools/palettes_site.lua`.

Run each one in Aseprite batch mode: `aseprite -b --script-param root=<procedural_lab> --script-param output=<folder> --script <script>`. `fx_on_materials.lua` also takes `samples=<folder with materials/ and concrete/>`. Images are shown with `image-rendering: pixelated` and only at whole-pixel scales, so keep them as PNG.
