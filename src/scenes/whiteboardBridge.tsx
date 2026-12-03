/**
 * Demo of the hand-over between the two layers, with no cut: the meeting room
 * reacts to bad news, then the camera pushes into the board, which turns into a
 * mechanics view.
 *
 * Markers: bad_news, zoom_into_board, machine_view, end.
 */
import {Camera, Grid, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  delay,
  easeOutBack,
  waitFor,
  waitUntil,
} from '@motion-canvas/core';

import {SandboxMatrix} from '../components/mechanics/SandboxMatrix';
import {createCameraScene} from '../components/mechanics/createCameraScene';
import {zoomFromWhiteboard} from '../components/mechanics/zoomFromWhiteboard';
import {backgrounds} from '../lib/backgrounds';
import {Person} from '../lib/characters/Person';
import {cast} from '../lib/characters/looks';
import {loadFonts} from '../lib/fonts';
import {colors, text} from '../lib/theme';
import {mech} from '../theme/mechanicsTheme';

// 16:9, one third of the frame, so the view inside it is drawn at 1/3 size.
const BOARD = {width: 640, height: 360};

const attendees = [cast.manFormal, cast.womanCasual, cast.manCasual];
const seats = [140, 440, 740];

export default makeScene2D(function* (view) {
  yield loadFonts();

  const camera = createRef<Camera>();
  const board = createRef<Rect>();
  const inside = createRef<Rect>();
  const matrix = createRef<SandboxMatrix>();
  const presenter = createRef<Person>();
  const people = attendees.map(() => createRef<Person>());
  const bars = [90, 130, 170, 200].map(height => createSignal(height));
  const lastBar = createSignal<string>(colors.teal);

  view.add(
    <Camera ref={camera} scene={createCameraScene(() => camera())}>
      <backgrounds.meetingRoom />

      {attendees.map((look, i) => (
        <Person ref={people[i]} look={look} pose="table" seed={i * 1.7} x={seats[i]} y={225 + look.body.legs} />
      ))}
      <Node>
        <Rect x={440} y={330} width={900} height={290} radius={24} fill="#a8684e" />
        <Rect x={440} y={190} width={960} height={44} radius={20} fill="#d99873" />
      </Node>
      <Person ref={presenter} look={cast.womanFormal} x={-800} y={440} pose="present" emotion="happy" />

      <Rect x={-400} y={-170} width={BOARD.width + 28} height={BOARD.height + 28} radius={24} fill="#7075c9" />
      <Rect ref={board} x={-400} y={-170} width={BOARD.width} height={BOARD.height} fill={colors.white} clip>
        <Txt {...text} y={-130} fontSize={38} fill={colors.ink} text="Quarterly results" />
        {bars.map((height, i) => (
          <Rect x={-180 + i * 120} y={() => 140 - height() / 2} width={76} height={height} radius={10} fill={i === 3 ? lastBar : [colors.blue, colors.purple, colors.teal][i]} />
        ))}
        <Line points={[[-250, 142], [250, 142]]} stroke={colors.ink} lineWidth={7} lineCap="round" />

        {/* The mechanics view waits inside the board. */}
        <Rect ref={inside} width={BOARD.width} height={BOARD.height} fill={mech.background} opacity={0} clip>
          <Node scale={BOARD.width / 1920}>
            <Grid width={1920} height={1080} spacing={mech.gridSpacing} stroke={mech.grid} lineWidth={2} />
            <SandboxMatrix ref={matrix} />
          </Node>
        </Rect>
      </Rect>
    </Camera>,
  );

  yield presenter().live();
  for (const person of people) yield person().live();
  yield matrix().live();

  yield* waitUntil('bad_news');
  lastBar(colors.red);
  yield* all(
    bars[3](45, 0.7, easeOutBack),
    presenter().emote('sad'),
    ...people.map((person, i) =>
      delay(0.35 + i * 0.12, all(person().emote((['angry', 'sad', 'surprised'] as const)[i]), person().glance(-1, -0.3))),
    ),
  );

  yield* waitUntil('zoom_into_board');
  yield* all(
    zoomFromWhiteboard(camera(), board(), 1.8),
    delay(0.55, inside().opacity(1, 0.8)),
  );

  yield* waitUntil('machine_view');
  yield* matrix().playIsolation();
  yield* matrix().playBoard();

  yield* waitUntil('end');
  yield* waitFor(1);
});
