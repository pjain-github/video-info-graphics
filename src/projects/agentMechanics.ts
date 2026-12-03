import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import agentMechanics from '../scenes/agentMechanics?scene';

export default makeProject({
  scenes: [agentMechanics],
});
