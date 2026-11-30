// Usage: node scripts/render.mjs <file.html> [WxH] [scale]
// Writes shot.png next to the HTML. Uses the Playwright install available on the machine.
import { createRequire } from 'node:module';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [file, size = '1080x1350', scale = '1'] = process.argv.slice(2);
if (!file) { console.error('usage: render.mjs <file.html> [WxH] [scale]'); process.exit(1); }
const [width, height] = size.split('x').map(Number);
const abs = path.resolve(file);
const out = path.join(path.dirname(abs), Number(scale) > 1 ? `shot@${scale}x.png` : 'shot.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(scale) });
await page.goto('file://' + abs, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, clip: { x: 0, y: 0, width, height } });
const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
await browser.close();
console.log(out);
console.log('fonts loaded:', [...new Set(fonts)].join(', ') || 'none (system fallback)');
