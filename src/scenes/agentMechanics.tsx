/**
 * One continuous world, visited by a single camera. No cuts.
 *
 *   Zone 1 [0, 0]        hook_grid, chatbot_vs_agent
 *   Zone 2 [1800, 0]     rl_scorer, reward_hacking
 *   Zone 3 [1800, 1200]  sandbox_prison, artifactory_board
 *   Zone 4 [0, 1200]     scorer_deception, swarm_attack, shutdown_twist
 *   end                  hold on the last frame
 *
 * Every name is a waitUntil() marker: drag it on the editor timeline to match
 * the voiceover. Starting positions are stored in agentMechanics.meta.
 *
 * Fact check: docs/AGENT_STORY_FACT_CHECK.md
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

import {AgentLoopNode} from '../components/mechanics/AgentLoopNode';
import {createCameraScene} from '../components/mechanics/createCameraScene';
import {HookField} from '../components/mechanics/HookField';
import {RLScorerEngine} from '../components/mechanics/RLScorerEngine';
import {SandboxMatrix} from '../components/mechanics/SandboxMatrix';
import {SwarmBreachPipeline} from '../components/mechanics/SwarmBreachPipeline';
import {zoomLerp} from '../components/mechanics/primitives';
import {loadFonts} from '../lib/fonts';
import {mech} from '../theme/mechanicsTheme';

const ZONES = {
  loop: new Vector2(0, 0),
  scorer: new Vector2(1800, 0),
  matrix: new Vector2(1800, 1200),
  breach: new Vector2(0, 1200),
};

export default makeScene2D(function* (view) {
  yield loadFonts();
  view.fill(mech.background);

  const camera = createRef<Camera>();
  const hook = createRef<Node>();
  const agentLoop = createRef<AgentLoopNode>();
  const scorer = createRef<RLScorerEngine>();
  const matrix = createRef<SandboxMatrix>();
  const breach = createRef<SwarmBreachPipeline>();
  const field = createSignal(1);
  const clock = createSignal(0);

  view.add(
    <Camera ref={camera} scene={createCameraScene(() => camera())} zoom={7}>
      <Grid position={[900, 600]} width={12480} height={9600} spacing={mech.gridSpacing} stroke={mech.grid} lineWidth={2} />
      <AgentLoopNode ref={agentLoop} position={ZONES.loop} opacity={0} />
      <RLScorerEngine ref={scorer} position={ZONES.scorer} opacity={0} />
      <SandboxMatrix ref={matrix} position={ZONES.matrix} opacity={0} />
      <SwarmBreachPipeline ref={breach} position={ZONES.breach} opacity={0} />
      <Node ref={hook}>
        <HookField field={field} pulse={() => (Math.sin(clock() * 4) + 1) / 2} />
      </Node>
    </Camera>,
  );

  yield clock(600, 600, linear);
  yield agentLoop().live();
  yield matrix().live();

  /** Glides to a zone, pulling back a little on the way to show the distance. */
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

  // Zone 1: one sandbox, then thousands, then one agent.
  yield* waitUntil('hook_grid');
  yield* camera().zoom(0.2, 3.6, easeInOutCubic, zoomLerp);

  yield* waitUntil('chatbot_vs_agent');
  yield* all(
    camera().zoom(1, 1.8, easeInOutCubic, zoomLerp),
    delay(0.5, hook().opacity(0, 1)),
    delay(0.9, agentLoop().opacity(1, 0.8)),
  );
  hook().remove();
  yield* agentLoop().playChatbot();
  yield* agentLoop().playAgent(5);

  // Zone 2.
  yield* waitUntil('rl_scorer');
  yield* travel(ZONES.scorer, scorer());
  yield* scorer().playNormal();

  yield* waitUntil('reward_hacking');
  yield* scorer().playRewardHack();

  // Zone 3.
  yield* waitUntil('sandbox_prison');
  yield* travel(ZONES.matrix, matrix());
  yield* matrix().playIsolation();

  yield* waitUntil('artifactory_board');
  yield* matrix().playBoard();

  // Zone 4.
  yield* waitUntil('scorer_deception');
  yield* travel(ZONES.breach, breach());
  yield* breach().playTrap();

  yield* waitUntil('swarm_attack');
  yield* breach().playBreach();

  yield* waitUntil('shutdown_twist');
  yield* breach().playStop();

  yield* waitUntil('end');
  yield* waitFor(1);
});
