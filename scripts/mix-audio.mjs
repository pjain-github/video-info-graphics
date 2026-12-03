#!/usr/bin/env node
// Lays background music under a voiceover and lowers it while someone speaks.
//   npm run mix -- <voice> <music> <out.wav> [--music-volume 0.18]
// The result is as long as the voice track; short music loops, and it fades out.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const ffprobe = require('@ffprobe-installer/ffprobe').path;

const args = process.argv.slice(2);
const [voice, music, out] = args;
const flag = args.indexOf('--music-volume');
const volume = flag >= 0 ? Number(args[flag + 1]) : 0.18;
if (!voice || !music || !out || !fs.existsSync(voice) || !fs.existsSync(music) || !(volume >= 0)) {
  console.error('Usage: npm run mix -- <voice> <music> <out.wav> [--music-volume 0.18]');
  process.exit(1);
}
if ([voice, music].includes(out)) {
  console.error('The output must be a new file.');
  process.exit(1);
}

const duration = Number(
  execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice]),
);
const fade = Math.min(2, duration / 4);
const filter = [
  '[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[voice][key]',
  `[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=${volume},afade=t=in:d=1,afade=t=out:st=${duration - fade}:d=${fade}[bed]`,
  '[bed][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[ducked]',
  `[voice][ducked]amix=inputs=2:duration=first:dropout_transition=0,volume=2,alimiter=limit=0.95:level=false,atrim=0:${duration}`,
].join(';');

execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', voice, '-stream_loop', '-1', '-i', music, '-filter_complex', filter, '-t', String(duration), '-ar', '48000', out], {stdio: 'inherit'});
console.log(`${out} (${duration.toFixed(1)} s, music volume ${volume})`);
