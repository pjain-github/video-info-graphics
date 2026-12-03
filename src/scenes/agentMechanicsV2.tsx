/**
 * Second version of the mechanics layer, built after studying the reference
 * video's motion. All artwork is original. One continuous world, no cuts.
 *
 *   maze_task      a task draws itself, searchers hit dead ends, one solves it
 *   maze_shortcut  the sealed maze: no way in, then a route over the walls
 *   scale_out      pull back to well over a hundred mazes; red spreads
 *   message_card   follow one agent's message
 *   board_wakes    the message leads to the board: light, folders, visitors
 *   board_grows    branches grow and the counter climbs
 *   attack_route   the route turns red one section at a time
 *   swarm_pours    the swarm streams into the target
 *   stop_wave      agents stop at staggered moments
 *   end
 *
 * Markers are waitUntil() names. Starting positions are in the .meta file.
 * Fact check: docs/AGENT_STORY_FACT_CHECK.md
 */
import {Camera, Node, Rect, Spline, makeScene2D} from '@motion-canvas/2d';
import {
  Color,
  Vector2,
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutCubic,
  linear,
  sequence,
  waitFor,
  waitUntil,
} from '@motion-canvas/core';

import {createCameraScene} from '../components/mechanics/createCameraScene';
import {Label, Packet, TabularNumber, formatCount, zoomLerp} from '../components/mechanics/primitives';
import {Atmosphere} from '../components/mechanicsV2/Atmosphere';
import {AttackRoute, ROUTE_TARGET} from '../components/mechanicsV2/AttackRoute';
import {BoardHub} from '../components/mechanicsV2/BoardHub';
import {Bot, BotTone} from '../components/mechanicsV2/Bot';
import {copy2} from '../components/mechanicsV2/copy';
import {MAZE_BLUE, Maze} from '../components/mechanicsV2/Maze';
import {MazeWall} from '../components/mechanicsV2/MazeWall';
import {makeMaze} from '../components/mechanicsV2/mazeGen';
import {StopWave} from '../components/mechanicsV2/StopWave';
import {TypeCard} from '../components/mechanicsV2/TypeCard';
import {loadFonts} from '../lib/fonts';
import {mech} from '../theme/mechanicsTheme';

const CARD = new Vector2(0, 5200);
const BOARD = new Vector2(0, 7300);
const STOP = BOARD.add(new Vector2(ROUTE_TARGET[0], 1900));

export default makeScene2D(function* (view) {
  yield loadFonts();

  const clock = createSignal(0);
  const glow = Color.createSignal(MAZE_BLUE);
  const camera = createRef<Camera>();
  const left = createRef<Maze>();
  const right = createRef<Maze>();
  const wall = createRef<Node>();
  const spread = createSignal(0);
  const solver = createRef<Node>();
  const solverTone = createSignal<BotTone>('calm');
  const card = createRef<TypeCard>();
  const link = createRef<Spline>();
  const sent = createSignal(0);
  const hub = createRef<BoardHub>();
  const route = createRef<AttackRoute>();
  const stop = createRef<StopWave>();

  // Captions stay put on screen while the camera moves underneath.
  const title = createSignal('');
  const note = createSignal('');
  const titleColor = Color.createSignal(mech.text);
  const caption = createRef<Node>();
  const count = createSignal(0);
  const counter = createRef<Node>();
  const verdict = createRef<Node>();
  const verdictLines = [createRef<Node>(), createRef<Node>(), createRef<Node>()];
  const labels = [createRef<Node>(), createRef<Node>()];

  view.add(
    <>
      <Atmosphere glow={glow} clock={clock} />
      <Camera ref={camera} scene={createCameraScene(() => camera())}>
        <MazeWall ref={wall} spread={spread} opacity={0} />
        <Maze ref={left} data={makeMaze(4)} position={[-420, 0]} />
        <Maze ref={right} data={makeMaze(12, 7, 76, true)} position={[420, 0]} opacity={0} />
        <Node ref={labels[0]} position={[-420, 340]} opacity={0}>
          <Label fontSize={38} letterSpacing={3} text={copy2.maze.task} />
        </Node>
        <Node ref={labels[1]} position={[420, 340]} opacity={0}>
          <Label fontSize={38} letterSpacing={3} fill={mech.coral} text={copy2.maze.sealed} />
        </Node>
        <Bot ref={solver} tone={solverTone} clock={clock} position={[-820, 270]} scale={0} />

        <TypeCard ref={card} clock={clock} position={CARD} opacity={0} />
        <Spline ref={link} points={[[70, 5460], [70, 5900], [-260, 6300], [0, 6700], [0, 7050]]} smoothness={0.5} stroke={mech.amber} lineWidth={9} end={0} shadowColor={mech.amber} shadowBlur={24} />
        <Packet path={() => link()} progress={sent} color={mech.amber} size={46} />

        <AttackRoute ref={route} clock={clock} position={BOARD} opacity={0} />
        <BoardHub ref={hub} clock={clock} position={BOARD} />
        <StopWave ref={stop} clock={clock} position={STOP} />
      </Camera>

      <Node ref={caption} y={-455} opacity={0}>
        <Rect y={22} width={880} height={132} radius={28} fill={'rgba(9,9,11,0.86)'} />
        <Label fontSize={46} letterSpacing={6} fill={titleColor} text={title} />
        <Label y={50} fontSize={24} letterSpacing={3} fill={mech.muted} text={note} />
      </Node>
      <Node ref={counter} y={440} opacity={0}>
        <TabularNumber value={() => `${copy2.board.prefix}${formatCount(count())}`} fontSize={88} color={mech.amber} />
        <Label y={66} fontSize={28} letterSpacing={4} fill={mech.muted} text={copy2.board.counter} />
      </Node>
      <Node ref={verdict} y={430}>
        <Node ref={verdictLines[0]} opacity={0}>
          <Label y={-30} fontSize={64} letterSpacing={4} text={copy2.stop.title} />
        </Node>
        <Node ref={verdictLines[1]} opacity={0}>
          <Label y={36} fontSize={38} letterSpacing={4} fill={mech.amber} text={copy2.stop.cause} />
        </Node>
        <Node ref={verdictLines[2]} opacity={0}>
          <Label y={86} fontSize={26} letterSpacing={3} fill={mech.coral} text={copy2.stop.after} />
        </Node>
      </Node>
    </>,
  );

  yield clock(600, 600, linear);
  yield route().live();

  function* retitle(text: string, small: string, color: string = mech.text) {
    yield* caption().opacity(0, 0.25);
    title(text);
    note(small);
    titleColor(color);
    yield* caption().opacity(1, 0.35);
  }

  function* flyTo(to: Vector2, zoom: number, duration: number) {
    yield* all(camera().centerOn(to, duration, easeInOutCubic), camera().zoom(zoom, duration, easeInOutCubic, zoomLerp));
  }

  // 1. A task, drawn as a maze. Start close, then settle.
  camera().position([-420, 0]);
  camera().zoom(1.5);
  yield* waitUntil('maze_task');
  yield* all(left().build(1.6), camera().zoom(1.28, 1.8, easeOutCubic, zoomLerp));
  yield* labels[0]().opacity(1, 0.3);
  const tries = left().data.deadEnds;
  yield* all(
    ...tries.map((path, i) =>
      delay(i * 0.25, (function* () {
        yield* left().trace(path, mech.cyan, 620 + i * 90);
        yield* left().fail(path);
      })()),
    ),
  );
  yield* left().trace(left().data.solution, mech.amber, 700);
  yield* left().tint('#10b981', 0.4);

  // 2. The sealed one.
  yield* waitUntil('maze_shortcut');
  right().opacity(1);
  yield* all(flyTo(new Vector2(0, 0), 1, 1.2), delay(0.3, right().build(1.4)), retitle(copy2.maze.training, copy2.maze.note, mech.violet));
  yield* solver().scale(1, 0.4);
  yield* solver().position([100, 270], 0.7, easeInOutCubic);
  yield* all(
    ...right().data.deadEnds.map((path, i) =>
      delay(i * 0.2, (function* () {
        yield* right().trace(path, mech.cyan, 1150 + i * 120);
        yield* right().fail(path);
      })()),
    ),
  );
  yield* all(right().seal(), right().tint(mech.coral, 0.4), labels[1]().opacity(1, 0.3), glow(mech.coral, 0.8));
  yield* waitFor(0.5);
  solverTone('shared');
  yield* labels[1]().opacity(0, 0.2);
  yield* right().shortcut(1.5);
  yield* retitle(copy2.maze.shortcut, copy2.maze.note, mech.amber);

  // 3. Pull back: one of many.
  yield* waitUntil('scale_out');
  wall().opacity(1);
  yield* all(
    camera().zoom(0.19, 3.4, easeInOutCubic, zoomLerp),
    labels[0]().opacity(0, 0.6),
    solver().opacity(0, 0.6),
    glow(MAZE_BLUE, 1.2),
    delay(0.8, retitle(copy2.wall.title, copy2.wall.note)),
  );
  yield* all(spread(1, 2.6, linear), delay(0.6, glow(mech.coral, 2)));

  // 4. One agent's message.
  yield* waitUntil('message_card');
  card().opacity(1);
  yield* all(flyTo(CARD, 1, 2.2), caption().opacity(0, 0.5), glow(mech.cyan, 1.4));
  wall().remove();
  yield* card().type(2.6);

  // 5. The message travels to the board, and the camera follows it.
  yield* waitUntil('board_wakes');
  yield* link().end(1, 0.6, easeInOutCubic);
  yield* all(sent(1, 2.2, easeInOutCubic), delay(0.35, flyTo(BOARD, 0.9, 2.1)), delay(0.6, glow(mech.amber, 1.4)));
  yield* hub().wake();
  yield* retitle(copy2.board.title, copy2.board.host, mech.amber);
  link().opacity(0);
  yield* hub().fill(3.4);

  // 6. It grows.
  yield* waitUntil('board_grows');
  yield* all(hub().branch(), counter().opacity(1, 0.4), count(copy2.board.count, 2.8, easeOutCubic), camera().zoom(0.86, 3, easeInOutCubic, zoomLerp));

  // 7. The board shrinks into the first stop on a route.
  yield* waitUntil('attack_route');
  route().opacity(0);
  yield* all(
    hub().surroundings(0, 0.9),
    counter().opacity(0, 0.5),
    caption().opacity(0, 0.5),
    delay(0.5, hub().scale(0.36, 1.4, easeInOutCubic)),
    delay(0.5, flyTo(BOARD.add(new Vector2(1300, 130)), 0.6, 1.9)),
    delay(1.1, route().opacity(1, 0.9)),
    glow(mech.violet, 1.4),
  );
  yield* waitFor(0.6);
  yield* all(route().takeFirst(), delay(0.6, glow(mech.coral, 1.4)));
  yield* waitFor(0.4);
  yield* route().takeSecond();

  // 8. In.
  yield* waitUntil('swarm_pours');
  yield* all(route().pour(), flyTo(BOARD.add(new Vector2(2400, 90)), 1.05, 2.6));
  yield* waitFor(1.2);

  // 9. The stop.
  yield* waitUntil('stop_wave');
  title(copy2.stop.date);
  note(copy2.stop.note);
  titleColor('#7dd3fc');
  yield* all(flyTo(STOP, 1, 2), delay(0.5, glow(MAZE_BLUE, 1.2)), delay(1, stop().appear()), delay(1.4, caption().opacity(1, 0.4)));
  yield* waitFor(0.9);
  yield* stop().stop(4.6);
  yield* sequence(0.8, ...verdictLines.map(line => line().opacity(1, 0.5)));

  yield* waitUntil('end');
  yield* waitFor(1.2);
});
