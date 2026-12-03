import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import shot from '../scenes/sky-blue-dive/shot?scene';

// Optional temporary narration, made by `npm run voice:scratch`. A glob is used
// so the project still loads when the file does not exist.
const voice = Object.values(
  import.meta.glob('../../audio/sky-blue-dive.scratch.wav', {
    eager: true,
    as: 'url',
  }),
)[0] as string | undefined;

export default makeProject({
  scenes: [shot],
  audio: voice,
});
