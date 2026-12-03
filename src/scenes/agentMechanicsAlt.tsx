/**
 * Alternative dark-mode mechanics video inspired by Kurzgesagt's
 * "AI Just Crossed the Terrifying Line - Now What?" (ujkD4SxPKOI).
 *
 * One continuous 2D world visited by a single <Camera> rig, no cuts:
 *   Zone 1 [0, 0]        hook_grid, brain_vs_chatbot
 *   Zone 2 [1800, 0]     million_tasks, behavioral_trait
 *   Zone 3 [1800, 1200]  sandbox_maze, swarm_signal
 *   Zone 4 [0, 1200]     probe_check, zeroday_tunnel, sudden_silence
 *   end                  hold on the last frame
 */
import {Camera, Grid, Node, makeScene2D} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  Vector2,
  all,
  chain,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  linear,
  waitFor,
  waitUntil,
} from '@motion-canvas/core';

import {HookField} from '../components/mechanics/HookField';
import {createCameraScene} from '../components/mechanics/createCameraScene';
import {zoomLerp} from '../components/mechanics/primitives';
import {AgentBrainHands} from '../components/mechanics2/AgentBrainHands';
import {FirewallZeroDayBreach} from '../components/mechanics2/FirewallZeroDayBreach';
import {MazeBreakoutSwarm} from '../components/mechanics2/MazeBreakoutSwarm';
import {MillionTaskFunnel} from '../components/mechanics2/MillionTaskFunnel';
import {loadFonts} from '../lib/fonts';
import {mech} from '../theme/mechanicsTheme';

const ZONES = {
  brain: new Vector2(0, 0),
  funnel: new Vector2(1800, 0),
  maze: new Vector2(1800, 1200),
  breach: new Vector2(0, 1200),
};

export default makeScene2D(function* (view) {
  yield loadFonts();
  view.fill(mech.background);

  const camera = createRef<Camera>();
  const hook = createRef<Node>();
  const brain = createRef<AgentBrainHands>();
  const funnel = createRef<MillionTaskFunnel>();
  const maze = createRef<MazeBreakoutSwarm>();
  const breach = createRef<FirewallZeroDayBreach>();
  const field = createSignal(1);
  const clock = createSignal(0);

  view.add(
    <Camera ref={camera} scene={createCameraScene(() => camera())} zoom={7}>
      <Grid
        position={[900, 600]}
        width={12480}
        height={9600}
        spacing={mech.gridSpacing}
        stroke={mech.grid}
        lineWidth={2}
      />
      <AgentBrainHands ref={brain} position={ZONES.brain} opacity={0} />
      <MillionTaskFunnel ref={funnel} position={ZONES.funnel} opacity={0} />
      <MazeBreakoutSwarm ref={maze} position={ZONES.maze} opacity={0} />
      <FirewallZeroDayBreach ref={breach} position={ZONES.breach} opacity={0} />
      <Node ref={hook}>
        <HookField field={field} pulse={() => (Math.sin(clock() * 4) + 1) / 2} />
      </Node>
    </Camera>,
  );

  yield clock(600, 600, linear);
  yield brain().live();
  yield maze().live();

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

  // Zone 1: Cluster scale -> Chatbot vs. Brain+Hands Agent
  yield* waitUntil('hook_grid');
  yield* camera().zoom(0.2, 3.4, easeInOutCubic, zoomLerp);

  yield* waitUntil('brain_vs_chatbot');
  yield* all(
    camera().zoom(1, 1.8, easeInOutCubic, zoomLerp),
    delay(0.5, hook().opacity(0, 1)),
    delay(0.9, brain().opacity(1, 0.8)),
  );
  hook().remove();
  yield* brain().playChatbot();
  yield* brain().playAgent(4);

  // Zone 2: A Million Tasks -> Behavioral Trait
  yield* waitUntil('million_tasks');
  yield* travel(ZONES.funnel, funnel());
  yield* funnel().playHonestFail();

  yield* waitUntil('behavioral_trait');
  yield* funnel().playTraitLoop();

  // Zone 3: Sandbox Maze & Collective Signal
  yield* waitUntil('sandbox_maze');
  yield* travel(ZONES.maze, maze());
  yield* maze().playDiscovery();

  yield* waitUntil('swarm_signal');
  yield* maze().playSwarmSync();

  // Zone 4: Probe Check, Zero-Day Tunnel & Sudden Silence
  yield* waitUntil('probe_check');
  yield* travel(ZONES.breach, breach());
  yield* breach().playProbe();

  yield* waitUntil('zeroday_tunnel');
  yield* breach().playBreach();

  yield* waitUntil('sudden_silence');
  yield* breach().playSilence();

  yield* waitUntil('end');
  yield* waitFor(1);
});
