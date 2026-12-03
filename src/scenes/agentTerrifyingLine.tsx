/**
 * Hybrid 20% / 80% explainer following the Kurzgesagt "AI Just Crossed the
 * Terrifying Line" narrative pattern (no hard cuts):
 *
 *   Opening (~20%):   hook_alert -> zoom_into_board
 *     Adult cast in the meeting room reacts to an evaluation anomaly, then the
 *     camera pushes straight into the whiteboard into the dark mechanics world.
 *
 *   Mechanics (~80%):
 *     Zone 1 [0, 0]        hook_grid, chatbot_vs_agent
 *     Zone 2 [1800, 0]     rl_scorer, reward_hacking
 *     Zone 3 [1800, 1200]  sandbox_prison, artifactory_board
 *     Zone 4 [0, 1200]     scorer_deception, swarm_attack, shutdown_twist
 *
 *   Closing (~20%):   now_what -> end
 *     Returns to the adult cast in the lounge debating containment & oversight.
 *
 * Fact check: docs/AGENT_STORY_FACT_CHECK.md
 */
import {Camera, Grid, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  Vector2,
  all,
  chain,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutBack,
  linear,
  waitFor,
  waitUntil,
} from '@motion-canvas/core';

import {AgentLoopNode} from '../components/mechanics/AgentLoopNode';
import {HookField} from '../components/mechanics/HookField';
import {RLScorerEngine} from '../components/mechanics/RLScorerEngine';
import {SandboxMatrix} from '../components/mechanics/SandboxMatrix';
import {SwarmBreachPipeline} from '../components/mechanics/SwarmBreachPipeline';
import {createCameraScene} from '../components/mechanics/createCameraScene';
import {zoomLerp} from '../components/mechanics/primitives';
import {zoomFromWhiteboard} from '../components/mechanics/zoomFromWhiteboard';
import {FLOOR, backgrounds} from '../lib/backgrounds';
import {Person} from '../lib/characters/Person';
import {cast, variant} from '../lib/characters/looks';
import {Bubble, Icon, showBubble} from '../lib/characters/props';
import {loadFonts} from '../lib/fonts';
import {colors, text} from '../lib/theme';
import {mech} from '../theme/mechanicsTheme';

const BOARD = {width: 640, height: 360};
const HOOK_ZOOM = 7;

const ZONES = {
  loop: new Vector2(0, 0),
  scorer: new Vector2(1800, 0),
  matrix: new Vector2(1800, 1200),
  breach: new Vector2(0, 1200),
};

const meetingAttendees = [
  cast.manFormal,
  variant(cast.womanCasual, {
    skin: '#f1bd96',
    skinShade: '#d89f78',
    hair: '#b4532f',
    hairStyle: 'ponytail',
    outfit: {topColor: '#1fb5a8'},
  }),
  cast.manCasual,
];
const meetingSeats = [140, 440, 740];

const loungeCast = [
  cast.manCasual,
  variant(cast.womanCasual, {
    skin: '#f1bd96',
    skinShade: '#d89f78',
    hair: '#b4532f',
    hairStyle: 'ponytail',
    outfit: {topColor: '#1fb5a8'},
  }),
  cast.manFormal,
  cast.womanFormal,
];
const loungeSpots = [-540, -185, 185, 540];
const loungeIcons: Icon[] = ['idea', 'question', 'no', 'check'];

export default makeScene2D(function* (view) {
  yield loadFonts();
  view.fill(mech.background);

  const camera = createRef<Camera>();

  // Opening: Meeting room + whiteboard bridge.
  const openingRoom = createRef<Node>();
  const board = createRef<Rect>();
  const inside = createRef<Rect>();
  const presenter = createRef<Person>();
  const attendees = meetingAttendees.map(() => createRef<Person>());
  const bars = [70, 95, 115, 125].map(h => createSignal(h));
  const alertBarColor = createSignal<string>(colors.teal);
  const boardHeadline = createRef<Txt>();

  // Middle: Continuous 2D mechanics world.
  const mechanicsWorld = createRef<Node>();
  const hook = createRef<Node>();
  const agentLoop = createRef<AgentLoopNode>();
  const scorer = createRef<RLScorerEngine>();
  const matrix = createRef<SandboxMatrix>();
  const breach = createRef<SwarmBreachPipeline>();
  const field = createSignal(1);
  const clock = createSignal(0);

  // Closing: Lounge discussion ("Now what?").
  const closingLounge = createRef<Node>();
  const panel = loungeCast.map(() => createRef<Person>());
  const bubbles = loungeCast.map(() => createRef<Node>());

  view.add(
    <>
      <Camera ref={camera} scene={createCameraScene(() => camera())}>
        {/* Layer 1a: Opening human stakes in the meeting room */}
        <Node ref={openingRoom}>
          <backgrounds.meetingRoom />
          {meetingAttendees.map((look, i) => (
            <Person
              ref={attendees[i]}
              look={look}
              pose="table"
              seed={i * 1.7}
              x={meetingSeats[i]}
              y={225 + look.body.legs}
            />
          ))}
          <Node>
            <Rect x={440} y={330} width={900} height={290} radius={24} fill="#a8684e" />
            <Rect x={440} y={190} width={960} height={44} radius={20} fill="#d99873" />
          </Node>
          <Person ref={presenter} look={cast.womanFormal} x={-800} y={440} pose="present" emotion="happy" />

          <Rect x={-400} y={-170} width={BOARD.width + 28} height={BOARD.height + 28} radius={24} fill="#7075c9" />
          <Rect ref={board} x={-400} y={-170} width={BOARD.width} height={BOARD.height} fill={colors.white} clip>
            <Txt ref={boardHeadline} {...text} y={-130} fontSize={36} fill={colors.ink} text="Eval cluster status" />
            {bars.map((height, i) => (
              <Rect
                x={-180 + i * 120}
                y={() => 140 - height() / 2}
                width={76}
                height={height}
                radius={10}
                fill={i === 3 ? alertBarColor : [colors.blue, colors.purple, colors.teal][i]}
              />
            ))}
            <Line points={[[-250, 142], [250, 142]]} stroke={colors.ink} lineWidth={7} lineCap="round" />

            {/* Dark mechanics preview waiting inside the whiteboard */}
            <Rect ref={inside} width={BOARD.width} height={BOARD.height} fill={mech.background} opacity={0} clip>
              <Node scale={(BOARD.width / 1920) * HOOK_ZOOM}>
                <Grid width={1920} height={1080} spacing={mech.gridSpacing} stroke={mech.grid} lineWidth={2} />
                <HookField field={field} pulse={() => (Math.sin(clock() * 4) + 1) / 2} />
              </Node>
            </Rect>
          </Rect>
        </Node>

        {/* Layer 2: Continuous 80% dark-mode mechanics world */}
        <Node ref={mechanicsWorld} opacity={0}>
          <Grid
            position={[900, 600]}
            width={12480}
            height={9600}
            spacing={mech.gridSpacing}
            stroke={mech.grid}
            lineWidth={2}
          />
          <AgentLoopNode ref={agentLoop} position={ZONES.loop} opacity={0} />
          <RLScorerEngine ref={scorer} position={ZONES.scorer} opacity={0} />
          <SandboxMatrix ref={matrix} position={ZONES.matrix} opacity={0} />
          <SwarmBreachPipeline ref={breach} position={ZONES.breach} opacity={0} />
          <Node ref={hook}>
            <HookField field={field} pulse={() => (Math.sin(clock() * 4) + 1) / 2} />
          </Node>
        </Node>
      </Camera>

      {/* Layer 1b: Closing human stakes ("Now what?") */}
      <Node ref={closingLounge} opacity={0}>
        <backgrounds.lounge />
        {loungeCast.map((look, i) => (
          <Person ref={panel[i]} look={look} seed={i * 1.3 + 4} x={loungeSpots[i]} y={FLOOR + 20} scale={1.05} />
        ))}
        {loungeCast.map((_, i) => (
          <Bubble ref={bubbles[i]} icon={loungeIcons[i]} x={loungeSpots[i]} y={-345} scale={0} />
        ))}
      </Node>
    </>,
  );

  // Start continuous background life loops.
  yield presenter().live();
  for (const person of attendees) yield person().live();
  for (const person of panel) yield person().live();
  yield clock(600, 600, linear);
  yield agentLoop().live();
  yield matrix().live();

  /** Glides to a zone, pulling back slightly mid-flight to show spatial distance. */
  function* travel(to: Vector2, zone: Node, duration = 1.7): ThreadGenerator {
    yield* all(
      camera().centerOn(to, duration, easeInOutCubic),
      chain(
        camera().zoom(0.74, duration / 2, easeInOutCubic, zoomLerp),
        camera().zoom(1, duration / 2, easeInOutCubic, zoomLerp),
      ),
      delay(duration * 0.2, zone.opacity(1, duration * 0.5)),
    );
  }

  const attendLounge = (speaker: number) =>
    all(
      ...panel.map((person, i) =>
        person().glance(i === speaker ? 0 : Math.sign(speaker - i) * 0.9, 0, 0.3),
      ),
    );

  // --- Opening Human Hook (~20%) ---
  yield* waitUntil('hook_alert');
  alertBarColor(colors.red);
  boardHeadline().text('Outbound traffic · 01:30');
  yield* all(
    bars[3](230, 0.6, easeOutBack),
    presenter().emote('surprised'),
    ...attendees.map((person, i) =>
      delay(
        0.3 + i * 0.12,
        all(person().emote((['angry', 'sad', 'surprised'] as const)[i]), person().glance(-1, -0.3)),
      ),
    ),
  );
  yield* delay(0.2, presenter().emote('sad'));

  yield* waitUntil('zoom_into_board');
  yield* all(
    zoomFromWhiteboard(camera(), board(), 1.8),
    delay(0.55, inside().opacity(1, 0.8)),
  );

  // Hand over seamlessly from the board preview to the full-scale mechanics world.
  openingRoom().remove();
  camera().position(ZONES.loop);
  camera().zoom(HOOK_ZOOM);
  mechanicsWorld().opacity(1);

  // --- Zone 1: Scale of the cluster + Chatbot vs. Autonomous Agent ---
  yield* waitUntil('hook_grid');
  yield* camera().zoom(0.2, 3.4, easeInOutCubic, zoomLerp);

  yield* waitUntil('chatbot_vs_agent');
  yield* all(
    camera().zoom(1, 1.8, easeInOutCubic, zoomLerp),
    delay(0.5, hook().opacity(0, 1)),
    delay(0.9, agentLoop().opacity(1, 0.8)),
  );
  hook().remove();
  yield* agentLoop().playChatbot();
  yield* agentLoop().playAgent(5);

  // --- Zone 2: RL Training & Reward Hacking ---
  yield* waitUntil('rl_scorer');
  yield* travel(ZONES.scorer, scorer());
  yield* scorer().playNormal();

  yield* waitUntil('reward_hacking');
  yield* scorer().playRewardHack();

  // --- Zone 3: Isolated Sandboxes & Shared Artifactory Board ---
  yield* waitUntil('sandbox_prison');
  yield* travel(ZONES.matrix, matrix());
  yield* matrix().playIsolation();

  yield* waitUntil('artifactory_board');
  yield* matrix().playBoard();

  // --- Zone 4: Transcript Trap, Probe Sacrifice & Swarm Breach ---
  yield* waitUntil('scorer_deception');
  yield* travel(ZONES.breach, breach());
  yield* breach().playTrap();

  yield* waitUntil('swarm_attack');
  yield* breach().playBreach();

  yield* waitUntil('shutdown_twist');
  yield* breach().playStop();

  // --- Closing Human Stakes: "Now What?" (~20%) ---
  yield* waitUntil('now_what');
  yield* all(
    camera().zoom(0.75, 0.9, easeInOutCubic, zoomLerp),
    mechanicsWorld().opacity(0, 0.7),
    delay(0.25, closingLounge().opacity(1, 0.7)),
  );

  yield* all(
    attendLounge(1),
    panel[1]().emote('surprised'),
    panel[1]().pose('think'),
  );
  yield* all(showBubble(bubbles[1](), 1.8), panel[1]().talk(1.8));

  yield* all(
    attendLounge(2),
    panel[1]().pose('rest'),
    panel[1]().emote('neutral'),
    panel[2]().emote('angry'),
    panel[2]().pose('explain'),
  );
  yield* all(showBubble(bubbles[2](), 1.8), panel[2]().talk(1.8));

  yield* all(
    attendLounge(3),
    panel[2]().pose('crossed'),
    panel[2]().emote('neutral'),
    panel[3]().emote('happy'),
    panel[3]().pose('explain'),
  );
  yield* all(showBubble(bubbles[3](), 1.9), panel[3]().talk(1.9));

  yield* waitUntil('end');
  yield* waitFor(1);
});
