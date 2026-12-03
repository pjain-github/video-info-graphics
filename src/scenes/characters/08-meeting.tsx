import {Circle, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  Direction,
  all,
  createRef,
  createSignal,
  delay,
  easeOutBack,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';

import {backgrounds} from '../../lib/backgrounds';
import {Person} from '../../lib/characters/Person';
import {cast, variant} from '../../lib/characters/looks';
import {Bubble, createTags, showBubble} from '../../lib/characters/props';
import {loadFonts} from '../../lib/fonts';
import {colors, text} from '../../lib/theme';

const attendees = [
  cast.manFormal,
  variant(cast.womanCasual, {skin: '#f1bd96', skinShade: '#d89f78', hair: '#b4532f', hairStyle: 'ponytail', outfit: {topColor: '#1fb5a8'}}),
  variant(cast.manCasual, {skin: '#8d5a40', skinShade: '#744631', hair: '#1c1428', hairStyle: 'tousled', outfit: {top: 'sweater', topColor: '#ff8a3d', accent: '#fdf7ec', sleeve: 'long'}}),
  variant(cast.womanFormal, {skin: '#e8ac82', skinShade: '#cf8f66', hair: '#33243f', hairStyle: 'long', glasses: true, outfit: {topColor: '#2f7f8f', bottom: 'trousers'}}),
];
const seats = [10, 255, 500, 745];
const HIPS = 225; // seated hip height; the table hides everything below it

export default makeScene2D(function* (view) {
  yield loadFonts();

  const presenter = createRef<Person>();
  const people = attendees.map(() => createRef<Person>());
  const question = createRef<Node>();
  const idea = createRef<Node>();
  const heights = [90, 130, 170, 210].map(() => createSignal(0));
  const lastColor = createSignal<string>(colors.teal);
  const headline = createRef<Txt>();
  const tags = createTags('Meeting room');

  view.add(
    <>
      <backgrounds.meetingRoom />

      {/* Presentation screen with a live chart. */}
      <Node x={-465} y={-150}>
        <Rect width={610} height={430} radius={26} fill={colors.white} stroke="#7075c9" lineWidth={14} />
        <Txt ref={headline} {...text} y={-160} fontSize={46} fill={colors.ink} text="Quarterly results" />
        {heights.map((height, i) => (
          <Rect
            x={-180 + i * 120}
            y={() => 160 - height() / 2}
            width={76}
            height={height}
            radius={12}
            fill={i === 3 ? lastColor : [colors.blue, colors.purple, colors.teal][i]}
          />
        ))}
        <Line points={[[-250, 162], [250, 162]]} stroke={colors.ink} lineWidth={8} lineCap="round" />
      </Node>

      {/* Chairs go behind the people. */}
      {seats.map(x => (
        <Rect x={x} y={140} width={200} height={300} radius={[80, 80, 20, 20]} fill="#6b6fc4" />
      ))}
      {attendees.map((look, i) => (
        <Person ref={people[i]} look={look} seed={i * 1.7 + 0.4} pose="table" x={seats[i]} y={HIPS + look.body.legs} />
      ))}

      {/* The table goes in front of them. */}
      <Node>
        <Rect x={380} y={330} width={1030} height={290} radius={24} fill="#a8684e" />
        <Rect x={380} y={190} width={1090} height={44} radius={20} fill="#d99873" />
        {[130, 625].map(x => (
          <Node x={x} y={150}>
            <Rect width={120} height={74} radius={10} fill="#c8cdee" />
            <Circle size={22} fill="#ffffff" />
            <Rect y={40} width={150} height={12} radius={6} fill="#8d93c4" />
          </Node>
        ))}
        {[378, 868].map(x => (
          <Rect x={x} y={148} width={40} height={48} radius={[6, 6, 18, 18]} fill={colors.white} />
        ))}
      </Node>

      <Person ref={presenter} look={cast.womanFormal} x={-785} y={440} scale={1.08} seed={0.9} />

      <Bubble ref={question} icon="question" x={seats[1]} y={-300} scale={0} />
      <Bubble ref={idea} icon="idea" x={seats[2]} y={-300} scale={0} />
      {tags.node}
    </>,
  );

  yield presenter().live();
  for (const person of people) yield person().live();

  const everyone = (action: (person: Person) => any) => all(...people.map(person => action(person())));

  yield* slideTransition(Direction.Right, 0.5);

  // 1. The presenter walks the room through the numbers.
  yield* all(
    tags.show('Presenting'),
    presenter().emote('happy'),
    presenter().pose('present'),
    everyone(person => person.glance(-1, -0.4)),
  );
  yield* all(
    presenter().talk(2.4),
    ...heights.slice(0, 3).map((height, i) => delay(0.4 + i * 0.45, height([90, 150, 210][i], 0.5, easeOutBack))),
  );

  // 2. Bad news.
  headline().text('Sales dropped');
  lastColor(colors.red);
  yield* all(
    tags.show('Bad news'),
    heights[3](60, 0.6, easeOutBack),
    presenter().emote('sad'),
    presenter().talk(1.6),
    delay(0.4, all(people[0]().emote('angry'), people[1]().emote('sad'), people[2]().emote('surprised'), people[3]().emote('sad'))),
  );
  yield* waitFor(0.6);

  // 3. A hand goes up.
  yield* all(
    tags.show('A question'),
    people[1]().emote('neutral'),
    people[1]().pose('wave'),
    presenter().emote('neutral'),
    presenter().pose('rest'),
    presenter().glance(1),
  );
  yield* all(
    showBubble(question(), 1.9),
    people[1]().talk(1.7),
    people[0]().glance(1),
    people[2]().glance(-1),
    people[3]().glance(-1),
  );

  // 4. An idea.
  yield* all(
    tags.show('A new idea'),
    people[1]().pose('table'),
    people[2]().emote('happy'),
    people[2]().pose('wave'),
    people[0]().glance(1),
    people[1]().glance(1),
    people[3]().glance(-1),
    presenter().glance(1),
  );
  yield* all(showBubble(idea(), 2), people[2]().talk(2));

  // 5. The room gets behind it.
  headline().text('New plan');
  lastColor(colors.yellow);
  yield* all(
    tags.show('Agreement'),
    heights[3](250, 0.8, easeOutBack),
    people[2]().pose('table'),
    everyone(person => person.emote('happy')),
    everyone(person => person.glance(-1, -0.4)),
    presenter().emote('happy'),
    presenter().glance(0),
    presenter().pose('cheer'),
  );
  yield* all(presenter().jump(60), delay(0.2, people[0]().pose('cheer')), delay(0.35, people[3]().pose('cheer')));
  yield* waitFor(1);
});
