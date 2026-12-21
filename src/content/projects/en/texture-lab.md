---
title: Procedural Texture Lab
file: texture-lab.aseprite-extension
summary: An Aseprite extension that generates seamless pixel art textures and paints rust, moss or cracks over existing art.
icon: texture
featured: true
order: 2
stack: [Lua, Aseprite API]
# Add the itch.io link here once the page is up, e.g. { label: 'itch.io', href: 'https://<user>.itch.io/procedural-texture-lab' }
links: []
---

## What it does

Pick a material, a preset and a seed, and the extension paints a texture that tiles without a seam, ready to go on a wall or a floor in a game. There are ten materials: concrete, brick, wood, stone, metal, fabric, dirt, sand, grass and glass. Six details go over art you already have: cracks, scratches, rust, dirt, moss and wear. The result lands on a new layer, so one undo takes it back.

The same seed always gives the same image, so a texture can be made again later or shared as a handful of settings. Colors come from a ramp of 1 to 8 key colors, and materials with more than one part, like brick and mortar, take separate colors for each.

## How it works

Every material has its own algorithm, written from scratch in Lua with no external libraries, and the extension works offline inside Aseprite. Noise and shapes are computed on a periodic domain, where the right edge continues into the left one, which is why the tiles repeat cleanly.

Texture size follows the pixel density of the target rather than resolution. A bigger wood tile keeps the same number of growth rings and gains fine detail, instead of turning into dozens of thin stripes that shimmer once a game scales them down.

Checking whether a texture looks natural is hard to automate, so I built metrics for it, such as how much a motif repeats across the tile, and calibrated them against blind reviews of shuffled samples. When I rewrote the metal generator, the samples that failed those calibrated checks went from 43 to 2 out of 45. A batch suite of 111 tests runs inside Aseprite, and every sample on this page was exported by the extension itself.

## What I would do next

Save settings as recipes to reuse across all the assets of one scene, add peeling paint and damp stains to the details, and speed up large stone textures, which take about five seconds at 512×512.
