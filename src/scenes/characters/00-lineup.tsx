import {Node, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';

import {backgrounds} from '../../lib/backgrounds';
import {Person} from '../../lib/characters/Person';
import {CastName, cast} from '../../lib/characters/looks';
import {loadFonts} from '../../lib/fonts';
import {text} from '../../lib/theme';

const row: [CastName, string][] = [
  ['manCasual', 'Man · casual'],
  ['manFormal', 'Man · formal'],
  ['womanCasual', 'Woman · casual'],
  ['womanFormal', 'Woman · formal'],
  ['boy', 'Teen boy'],
  ['girl', 'Teen girl'],
];

export default makeScene2D(function* (view) {
  yield loadFonts();

  const people = row.map(() => createRef<Person>());

  view.add(
    <>
      <backgrounds.studio />
      <Txt {...text} y={-410} fontSize={76} text="Meet the cast" />
      {row.map(([name, label], i) => (
        <Node>
          <Person ref={people[i]} look={cast[name]} seed={i} position={[-750 + i * 300, 290]} />
          <Txt {...text} fontWeight={700} x={-750 + i * 300} y={365} fontSize={34} text={label} />
        </Node>
      ))}
    </>,
  );

  for (const person of people) yield person().live();

  yield* waitFor(0.6);
  yield* all(...people.map(person => person().emote('happy')));
  yield* all(...people.map(person => person().wave(1.8)));
  yield* waitFor(0.6);
});
