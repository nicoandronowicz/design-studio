// Remove the temporary export frames created by export-layers.js. Paste into use_figma; set the ids it returned.
const PAGE_ID = "32:2";
const IDS = ["<fg id>", "<idx id>"];
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const removed = [];
for (const id of IDS) { const n = await figma.getNodeByIdAsync(id); if (n && n.name.startsWith("TMP export")) { n.remove(); removed.push(id); } }
return { removed, remaining: page.children.map(c => c.name) };
