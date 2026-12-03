#!/usr/bin/env node
// Prints how long each waitUntil() section of a single-scene video really takes.
//   node .claude/skills/dark-mechanics-animation/measure-markers.mjs <project>
// It temporarily adds logging to the scene and clears its markers, loads the
// editor in headless Chrome, then restores both files. Don't edit them meanwhile.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const project = process.argv[2];
const scene = `src/scenes/${project}.tsx`;
const meta = `src/scenes/${project}.meta`;
if (!project || !fs.existsSync(scene) || !fs.existsSync(meta)) {
  console.error('Run from the repo root: measure-markers.mjs <project with src/scenes/<project>.tsx and .meta>');
  process.exit(1);
}

const require = createRequire(`${process.cwd()}/package.json`);
const puppeteer = require('puppeteer-core');
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = Number(process.env.MARKS_PORT ?? 9124);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const originals = new Map([scene, meta].map(file => [file, fs.readFileSync(file, 'utf8')]));
const restore = () => originals.forEach((text, file) => fs.writeFileSync(file, text));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => (restore(), process.exit(1)));

let server;
let browser;
const seen = new Map();
try {
  const instrumented = originals
    .get(scene)
    .replace(/^([ \t]*)yield\* waitUntil\('([\w-]+)'\);/gm, "$1console.log('MARK $2 ' + markThread().time());\n$&");
  fs.writeFileSync(scene, `import {useThread as markThread} from '@motion-canvas/core';\n${instrumented}`);
  fs.writeFileSync(meta, JSON.stringify({...JSON.parse(originals.get(meta)), timeEvents: []}, null, 2));

  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(PORT), '--strictPort'], {stdio: 'ignore'});
  const base = `http://localhost:${PORT}`;
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await sleep(500);
  }
  browser = await puppeteer.launch({executablePath: chrome, headless: true});
  const page = await browser.newPage();
  page.on('console', message => {
    const [tag, name, time] = message.text().split(' ');
    if (tag === 'MARK') seen.set(name, Number(time));
  });
  page.on('pageerror', error => console.error(error.message));
  await page.goto(`${base}/src/projects/${project}`, {waitUntil: 'networkidle0', timeout: 90_000});
  await sleep(12_000);
} finally {
  await browser?.close();
  server?.kill();
  await sleep(500);
  restore();
}

if (!seen.size) {
  console.error("No markers found. The scene needs lines like: yield* waitUntil('name');");
  process.exit(1);
}
const marks = [...seen];
console.log('marker                 starts (s, no pauses)   section length (s)');
marks.forEach(([name, time], i) => {
  const next = marks[i + 1]?.[1];
  console.log(`${name.padEnd(22)} ${time.toFixed(2).padStart(8)}              ${next === undefined ? '' : (next - time).toFixed(2)}`);
});
