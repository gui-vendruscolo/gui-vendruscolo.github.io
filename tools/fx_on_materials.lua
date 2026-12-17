-- Applies each Details effect over a real material tile, for the portfolio site.
local root = app.params.root
package.path = root .. "/?.lua;" .. package.path
local AsepriteImage = require("integration.image")
local Catalog = require("effects.catalog")
local Overlay = require("effects.overlay")

local S, out = app.params.samples, app.params.output
local pairs_ = {
  { "rust", "materials/metal/preset-2-smooth-metal_s307_128x128_tile.png" },
  { "scratches", "materials/metal/padrao_s307_128x128_tile.png" },
  { "cracks", "concrete/Clean_s307_128x128_tile.png" },
  { "moss", "materials/bricks/preset-1-old-brick_s307_128x128_tile.png" },
  { "dirt", "materials/wood/padrao_s307_128x128_tile.png" },
  { "wear", "materials/bricks/padrao_s307_128x128_tile.png" },
  { "moss", "materials/stone/preset-2-smooth-stone_s307_128x128_tile.png", "stone" },
  { "cracks", "materials/stone/preset-2-smooth-stone_s307_128x128_tile.png", "stone" },
}
local byId = {}
for _, e in ipairs(Catalog.new():list()) do byId[e.id] = e end
for _, p in ipairs(pairs_) do
  local src = AsepriteImage.toBuffer(Image { fromFile = S .. "/" .. p[2] })
  local overlay = Overlay.generate(byId[p[1]], src, { seed = 307, seamless = true })
  local name = p[1] .. (p[3] and ("-" .. p[3]) or "")
  local base = AsepriteImage.fromBuffer(src)
  base:saveAs(out .. "/" .. name .. "_antes.png")
  local comp = AsepriteImage.fromBuffer(src)
  comp:drawImage(AsepriteImage.fromBuffer(overlay))
  comp:saveAs(out .. "/" .. name .. "_depois.png")
  print(name)
end
print("FX_DONE")
