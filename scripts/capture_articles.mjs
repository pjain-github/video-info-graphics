// Screenshot article pages in headless Chrome (1920x1080) for use as on-screen sources.
// usage: node scripts/capture_articles.mjs <urls.json> <outDir>   urls.json = [{ "id": "pragmatic", "url": "https://..." }]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url + '/../../.opuscar/');
const { chromium } = require('playwright-core');
const [list, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const items = JSON.parse(fs.readFileSync(list, 'utf8'));
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const report = [];
for (const it of items) {
  const page = await ctx.newPage();
  try {
    const job = (async () => {
      const r = await page.goto(it.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await page.waitForTimeout(3500);
      await page.screenshot({ path: path.join(out, it.id + '.png'), timeout: 15000 });
      return `${it.id}\t${r?.status()}\t${await page.title()}`;
    })();
    report.push(await Promise.race([job, new Promise((_, rej) => setTimeout(() => rej(new Error('hard timeout 50s')), 50000))]));
  } catch (e) { report.push(`${it.id}\tFAIL\t${String(e.message).split('\n')[0]}`); }
  console.log(report[report.length - 1]);
  await page.close();
}
await browser.close(); console.log(report.join('\n'));
