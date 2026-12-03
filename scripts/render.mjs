#!/usr/bin/env node
// Renders one video without opening the editor yourself.
//   npm run render -- <project>          1920x1080  -> output/<project>.mp4
//   npm run render -- <project> --4k     3840x2160  -> output/<project>-4k.mp4
import {execFileSync, spawn} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import puppeteer from 'puppeteer-core';

const require = createRequire(import.meta.url);
const ffprobe = require('@ffprobe-installer/ffprobe').path;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const args = process.argv.slice(2);
const project = args.find(arg => !arg.startsWith('--'));
const fourK = args.includes('--4k');
const PORT = Number(process.env.RENDER_PORT ?? 9123);
const TIMEOUT_MINUTES = Number(process.env.RENDER_TIMEOUT_MINUTES ?? 20);
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const names = fs.readdirSync('src/projects').filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
if (!names.includes(project)) {
  console.error(`Usage: npm run render -- <project> [--4k]\nProjects: ${names.join(', ')}`);
  process.exit(1);
}
if (!fs.existsSync(chrome)) {
  console.error(`Chrome not found at "${chrome}". Set CHROME_PATH.`);
  process.exit(1);
}

const meta = `src/projects/${project}.meta`;
const raw = `output/${project}.mp4`; // where the exporter always writes
const target = fourK ? `output/${project}-4k.mp4` : raw;
const stash = `output/${project}.previous.mp4`;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// A Mac that idle-sleeps mid-render leaves a broken file.
if (process.platform === 'darwin') {
  spawn('caffeinate', ['-dimsu', '-w', String(process.pid)], {stdio: 'ignore'}).unref();
}

const originalMeta = fs.existsSync(meta) ? fs.readFileSync(meta, 'utf8') : null;
let server;
let browser;
let succeeded = false;

try {
  // Keep the previous export safe until the new one is complete.
  if (fs.existsSync(raw)) fs.renameSync(raw, stash);

  if (originalMeta) {
    const settings = JSON.parse(originalMeta);
    if (settings.rendering) {
      settings.rendering.resolutionScale = fourK ? 2 : 1;
      fs.writeFileSync(meta, JSON.stringify(settings, null, 2));
    } else if (fourK) {
      throw new Error('Open this project once with `npm start` before a 4K render.');
    }
  } else if (fourK) {
    throw new Error('Open this project once with `npm start` before a 4K render.');
  }

  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(PORT), '--strictPort'], {stdio: 'ignore'});
  const base = `http://localhost:${PORT}`;
  for (let i = 0; ; i++) {
    if (server.exitCode !== null) throw new Error(`Dev server exited. Is port ${PORT} in use?`);
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    if (i > 60) throw new Error('Dev server did not start.');
    await sleep(500);
  }

  browser = await puppeteer.launch({executablePath: chrome, headless: true, protocolTimeout: 0});
  const page = await browser.newPage();
  await page.setViewport({width: 1600, height: 1100});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));

  // With only one project the editor is served from the root.
  const url = names.length === 1 ? base : `${base}/src/projects/${project}`;
  await page.goto(url, {waitUntil: 'networkidle0', timeout: 90_000});
  await sleep(3000);
  if (errors.length) throw new Error(`The project has errors:\n${errors.slice(0, 5).join('\n')}`);

  const selected = await page.evaluate(() => {
    for (const select of document.querySelectorAll('select')) {
      const option = [...select.options].find(o => o.text.includes('FFmpeg'));
      if (option) {
        select.value = option.value;
        select.dispatchEvent(new Event('change', {bubbles: true}));
        return true;
      }
    }
    return false;
  });
  if (!selected) throw new Error('FFmpeg exporter not found in the editor.');
  await sleep(2000);

  await page.evaluate(() =>
    [...document.querySelectorAll('button')].find(b => b.innerText.trim().toUpperCase() === 'RENDER').click(),
  );
  console.log(`Rendering ${project} at ${fourK ? '3840x2160' : '1920x1080'}...`);

  // Done only when ffprobe can read the file and it has stopped changing.
  const start = Date.now();
  let lastSize = -1;
  while (!succeeded) {
    if (Date.now() - start > TIMEOUT_MINUTES * 60_000) {
      throw new Error(`Timed out. ${errors.slice(0, 5).join('\n')}`);
    }
    await sleep(3000);
    try {
      execFileSync(ffprobe, ['-v', 'error', raw], {stdio: 'pipe'});
      const size = fs.statSync(raw).size;
      succeeded = size === lastSize;
      lastSize = size;
    } catch {
      lastSize = -1;
    }
  }
  console.log(`Finished in ${Math.round((Date.now() - start) / 1000)} s`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server?.kill();
  await sleep(500);
  if (originalMeta !== null) fs.writeFileSync(meta, originalMeta);

  if (succeeded) {
    if (target !== raw) {
      fs.renameSync(raw, target);
      if (fs.existsSync(stash)) fs.renameSync(stash, raw);
    } else {
      fs.rmSync(stash, {force: true});
    }
    const info = execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'stream=codec_type,width,height:format=duration', '-of', 'default=nw=1', target]);
    console.log(`${target}\n${info}`.trim());
  } else if (fs.existsSync(stash)) {
    fs.renameSync(stash, raw); // put the previous export back
  }
}
