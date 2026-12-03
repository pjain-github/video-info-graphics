import {View2D} from '@motion-canvas/2d';
import {Direction, ThreadGenerator, all, createRef, slideTransition, waitFor} from '@motion-canvas/core';

import {BackgroundName, FLOOR, backgrounds} from '../backgrounds';
import {loadFonts} from '../fonts';
import {Person} from './Person';
import {CastName, cast} from './looks';
import {createTags} from './props';

/**
 * The same acting routine for any character on any background: walk in, greet,
 * talk, then sad, angry, surprised and happy. Change the two names to swap them.
 */
export function* soloShowcase(
  view: View2D,
  who: CastName,
  where: BackgroundName,
  title: string,
): ThreadGenerator {
  yield loadFonts();

  const Background = backgrounds[where];
  const person = createRef<Person>();
  const tags = createTags(title);

  view.add(
    <>
      <Background />
      <Person ref={person} look={cast[who]} x={-1120} y={FLOOR} scale={1.2} />
      {tags.node}
    </>,
  );

  yield person().live();
  yield* slideTransition(Direction.Right, 0.5);

  yield* tags.show('Walking');
  yield* person().walkTo(0, 2.2);

  yield* all(tags.show('Happy'), person().emote('happy'));
  yield* person().wave(1.5);

  yield* all(tags.show('Talking'), person().emote('neutral'), person().pose('explain'));
  yield* person().talk(1.4);

  yield* all(tags.show('Sad'), person().emote('sad'), person().pose('rest'), person().glance(-0.3, 0.9));
  yield* waitFor(1.3);

  yield* all(tags.show('Angry'), person().emote('angry'), person().pose('crossed'), person().glance(0, 0));
  yield* waitFor(0.4);
  yield* person().talk(0.8);
  yield* waitFor(0.2);

  yield* all(tags.show('Surprised'), person().emote('surprised'), person().pose('rest', 0.25));
  yield* person().jump(55);
  yield* waitFor(0.4);

  yield* all(tags.show('Excited'), person().emote('happy'), person().pose('cheer'));
  yield* person().jump(45);
  yield* waitFor(0.6);
}
