import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import whiteboardBridge from '../scenes/whiteboardBridge?scene';

export default makeProject({
  scenes: [whiteboardBridge],
});
