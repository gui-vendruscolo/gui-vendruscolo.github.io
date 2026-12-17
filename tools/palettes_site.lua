-- One 96 px tile per predefined palette, for chosen materials, same seed.
package.path = app.params.root .. "/?.lua;" .. package.path
local AsepriteImage = require("integration.image")
local Catalog = require("generators.catalog")
local Palettes = require("generators.palettes")
local State = require("ui.texture_state")
local catalog = Catalog.new()
for _, m in ipairs(catalog:list()) do
  if m.id == "bricks" or m.id == "wood" or m.id == "fabric" then
    local cells = { { keys = {}, name = "default" } }
    for _, p in ipairs(Palettes.forMaterial(m.id)) do cells[#cells+1] = { keys = p.keys, name = p.name or p.id } end
    for i, c in ipairs(cells) do
      local buf = State.new():get(m, State.normalize(m, { width = 96, height = 96, seed = 7, seamless = true, keys = c.keys, params = m.presets[m.defaultPreset] }))
      AsepriteImage.fromBuffer(buf):saveAs(("%s/%s_%d.png"):format(app.params.output, m.id, i))
      print(m.id, i, c.name)
    end
  end
end
