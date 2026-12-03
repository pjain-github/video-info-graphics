import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import shot from '../scenes/unified-memory/shot?scene';

// Optional temporary narration, made by `npm run voice:unified`.
const voice = Object.values(
  import.meta.glob('../../audio/unified-memory.scratch.wav', {
    eager: true,
    as: 'url',
  }),
)[0] as string | undefined;

export default makeProject({
  scenes: [shot],
  audio: voice,
});
