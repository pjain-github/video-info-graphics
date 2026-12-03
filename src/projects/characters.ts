import {makeProject} from '@motion-canvas/core';

import '../lib/fonts';
import lineup from '../scenes/characters/00-lineup?scene';
import manCasual from '../scenes/characters/01-man-casual?scene';
import manFormal from '../scenes/characters/02-man-formal?scene';
import womanCasual from '../scenes/characters/03-woman-casual?scene';
import womanFormal from '../scenes/characters/04-woman-formal?scene';
import teenBoy from '../scenes/characters/05-teen-boy?scene';
import teenGirl from '../scenes/characters/06-teen-girl?scene';
import discussion from '../scenes/characters/07-discussion?scene';
import meeting from '../scenes/characters/08-meeting?scene';

export default makeProject({
  scenes: [
    lineup,
    manCasual,
    manFormal,
    womanCasual,
    womanFormal,
    teenBoy,
    teenGirl,
    discussion,
    meeting,
  ],
});
