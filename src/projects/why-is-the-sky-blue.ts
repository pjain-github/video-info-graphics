import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import intro from '../scenes/why-is-the-sky-blue/01-intro?scene';
import light from '../scenes/why-is-the-sky-blue/02-light?scene';
import scatter from '../scenes/why-is-the-sky-blue/03-scatter?scene';

export default makeProject({
  scenes: [intro, light, scatter],
});
