import {Node, makeScene2D} from '@motion-canvas/2d';
import {Direction, all, createRef, delay, slideTransition, waitFor} from '@motion-canvas/core';

import {FLOOR, backgrounds} from '../../lib/backgrounds';
import {Person} from '../../lib/characters/Person';
import {cast, variant} from '../../lib/characters/looks';
import {Bubble, Icon, createTags, showBubble} from '../../lib/characters/props';
import {loadFonts} from '../../lib/fonts';

const group = [
  cast.manCasual,
  cast.womanCasual,
  variant(cast.manCasual, {skin: '#8d5a40', skinShade: '#744631', hair: '#1c1428', hairStyle: 'tousled', outfit: {top: 'sweater', topColor: '#8c6cff', accent: '#2ee6c5', sleeve: 'long', bottomColor: '#2f3566'}}),
  cast.womanFormal,
];
const spots = [-540, -185, 185, 540];

export default makeScene2D(function* (view) {
  yield loadFonts();

  const people = group.map(() => createRef<Person>());
  const bubbles = group.map(() => createRef<Node>());
  const icons: Icon[] = ['idea', 'question', 'no', 'check'];
  const tags = createTags('Group discussion');

  view.add(
    <>
      <backgrounds.lounge />
      {group.map((look, i) => (
        <Person ref={people[i]} look={look} seed={i * 1.3} x={spots[i]} y={FLOOR + 20} scale={1.05} />
      ))}
      {group.map((_, i) => (
        <Bubble ref={bubbles[i]} icon={icons[i]} x={spots[i]} y={-345} scale={0} />
      ))}
      {tags.node}
    </>,
  );

  for (const person of people) yield person().live();

  /** Everyone else turns to look at the speaker. */
  const attend = (speaker: number) =>
    all(
      ...people.map((person, i) =>
        person().glance(i === speaker ? 0 : Math.sign(speaker - i) * 0.9, 0, 0.3),
      ),
    );
  const everyone = (action: (person: Person) => any) => all(...people.map(person => action(person())));

  yield* slideTransition(Direction.Right, 0.5);

  // 1. Someone shares an idea.
  yield* all(tags.show('Sharing an idea'), attend(0), people[0]().emote('happy'), people[0]().pose('explain'));
  yield* all(showBubble(bubbles[0](), 2.2), people[0]().talk(2.2), delay(0.8, people[3]().emote('happy')));

  // 2. A question.
  yield* all(
    tags.show('A question'), attend(1), people[0]().pose('rest'), people[0]().emote('neutral'),
    people[1]().emote('surprised'), people[1]().pose('think'), people[3]().emote('neutral'),
  );
  yield* all(showBubble(bubbles[1](), 2), people[1]().talk(1.8));

  // 3. Disagreement.
  yield* all(
    tags.show('Disagreement'), attend(2), people[1]().emote('neutral'), people[1]().pose('rest'),
    people[2]().emote('angry'), people[2]().pose('explain'),
  );
  yield* all(
    showBubble(bubbles[2](), 2.2),
    people[2]().talk(2.2),
    delay(0.7, all(people[0]().emote('sad'), people[1]().emote('surprised'))),
  );

  // 4. A way forward.
  yield* all(
    tags.show('A solution'), attend(3), people[2]().pose('crossed'),
    people[3]().emote('happy'), people[3]().pose('explain'),
  );
  yield* all(showBubble(bubbles[3](), 2.2), people[3]().talk(2.2), delay(1.2, people[2]().emote('neutral')));

  // 5. Agreement.
  yield* all(tags.show('Agreement'), everyone(person => person.emote('happy')), everyone(person => person.glance(0)));
  yield* all(people[0]().pose('cheer'), people[1]().wave(1.4), people[2]().pose('rest'), people[3]().pose('rest'));
  yield* all(people[0]().jump(60), delay(0.12, people[3]().jump(40)));
  yield* waitFor(0.6);
});
