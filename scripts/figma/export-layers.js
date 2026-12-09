// Figma layer export helper. Paste into the `use_figma` tool (Plugin API), after loading the figma-use skill.
// Makes temporary copies of a frame that keep only some layers visible, so each copy can be exported as a
// transparent PNG with get_screenshot (contentsOnly: true). Then run cleanup.js with the returned ids.
//
// Why copies: hiding layers on the original would touch the client's file; and hiding with visible=false
// collapses auto-layout rows (positions shift). This helper hides with opacity 0, which keeps layout intact.
//
// ---- edit these ----
const FRAME_ID = "33:64";                      // the post frame to export
const PAGE_ID = "32:2";                        // its page
const REMOVE_NAMED = ["Background"];           // direct children to delete in every copy (e.g. the background instance)
const MOVING_COMPONENT_IDS = ["32:37", "32:40"]; // instances of these components are animated in code: hide them
const MOVING_TEXT = /^\d\d$/;                  // text that is animated separately (here: the 01/02/03 indexes)
const LAYERS = {                               // one temporary frame per layer to export
  fg:  { keep: "static" },                     // everything except moving layers
  idx: { keep: "movingText", color: { r: 0.988, g: 0.988, b: 0.988 } }, // only the moving text, recoloured white
};
// --------------------

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const F = await figma.getNodeByIdAsync(FRAME_ID);
const moving = new Set(MOVING_COMPONENT_IDS);
const out = {};
let row = 0;
for (const [name, spec] of Object.entries(LAYERS)) {
  const c = F.clone();
  c.name = `TMP export ${F.name} ${name}`; c.x = F.x; c.y = F.y + F.height + 400 + row++ * (F.height + 200); c.fills = [];
  for (const n of c.children.filter(ch => REMOVE_NAMED.includes(ch.name))) n.remove();
  for (const n of [...c.findAll(() => true)]) {
    if ("manualKeyframeTracks" in n) { try { if (Object.keys(n.manualKeyframeTracks || {}).length) n.manualKeyframeTracks = {}; } catch (e) { /* instance sublayer */ } }
    let isMovingInstance = false;
    if (n.type === "INSTANCE") { const mc = await n.getMainComponentAsync(); isMovingInstance = !!mc && moving.has(mc.id); }
    const isMovingText = n.type === "TEXT" && MOVING_TEXT.test(n.characters);
    if (spec.keep === "static" && (isMovingInstance || isMovingText)) n.opacity = 0;
    if (spec.keep === "movingText") {
      if (isMovingText) {
        await figma.loadFontAsync(n.fontName);
        if (spec.color) n.fills = [{ type: "SOLID", color: spec.color }];
      } else if (n.type === "TEXT" || n.type === "INSTANCE" || isMovingInstance) n.opacity = 0;
    }
  }
  out[name] = c.id;
}
return { tempFrames: out, next: "get_screenshot each id with contentsOnly:true and maxDimension = frame width, curl into <job>/motion/assets/<layout>_<name>.png, then run cleanup.js" };
