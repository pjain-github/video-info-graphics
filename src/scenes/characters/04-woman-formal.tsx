import {makeScene2D} from '@motion-canvas/2d';

import {soloShowcase} from '../../lib/characters/showcase';

export default makeScene2D(function* (view) {
  yield* soloShowcase(view, 'womanFormal', 'city', 'Woman · formal');
});
