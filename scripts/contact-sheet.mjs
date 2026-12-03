#!/usr/bin/env node
// Puts frames from a video into one image, to check the visuals quickly.
//   npm run sheet -- <video.mp4> [--count 12] [--times 1.5,4,9]
// Frames are ordered left to right, top to bottom. Writes output/sheets/<video>.png
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const ffprobe = require('@ffprobe-installer/ffprobe').path;

const args = process.argv.slice(2);
const option = name => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const video = args[0];
if (!video || !fs.existsSync(video)) {
  console.error('Usage: npm run sheet -- <video.mp4> [--count 12] [--times 1.5,4,9]');
  process.exit(1);
}

const duration = Number(
  execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]),
);
const count = Number(option('--count') ?? 12);
const times = option('--times')
  ? option('--times').split(',').map(Number)
  : Array.from({length: count}, (_, i) => ((i + 0.5) * duration) / count);

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'));
try {
  times.forEach((time, i) => {
    execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', time.toFixed(2), '-i', video, '-frames:v', '1', '-vf', 'scale=640:-1', path.join(temp, `${String(i).padStart(3, '0')}.png`)]);
  });
  const columns = Math.min(3, times.length);
  const rows = Math.ceil(times.length / columns);
  fs.mkdirSync('output/sheets', {recursive: true});
  const out = `output/sheets/${path.parse(video).name}.png`;
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', path.join(temp, '%03d.png'), '-vf', `tile=${columns}x${rows}:padding=6`, '-frames:v', '1', out]);
  console.log(`${out}\nFrame times (s): ${times.map(t => t.toFixed(1)).join(', ')}`);
} finally {
  fs.rmSync(temp, {recursive: true, force: true});
}
