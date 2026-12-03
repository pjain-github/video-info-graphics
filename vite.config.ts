import motionCanvasModule from '@motion-canvas/vite-plugin';
import ffmpegModule from '@motion-canvas/ffmpeg';
import {defineConfig} from 'vite';

// Both plugins ship as CommonJS. Depending on how Vite loads this file, the
// plugin function is either the import itself or its `default` property.
const interop = <T>(mod: T): T => (mod as {default?: T}).default ?? mod;

export default defineConfig({
  plugins: [
    // Every file in src/projects is one video. Restart `npm start` after adding one.
    interop(motionCanvasModule)({project: './src/projects/*.ts'}),
    interop(ffmpegModule)(),
  ],
});
