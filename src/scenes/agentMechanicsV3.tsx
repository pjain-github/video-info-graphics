/**
 * agentMechanics, remade with the dark-mechanics-animation skill: no grid, a
 * background glow that follows the mood, the channel's agent design, larger text
 * and fixed captions. Story and layouts follow version 1.
 *
 **
 * One continuous world, visited by a single camera. No cuts.
 *
 *   Zone 1 [0, 0]        hook_grid, chatbot_vs_agent
 *   Zone 2 [1800, 0]     rl_scorer, reward_hacking
 *   Zone 3 [1800, 1200]  sandbox_prison, artifactory_board
 *   Zone 4 [0, 1200]     scorer_deception, swarm_attack, shutdown_twist
 *   end                  hold on the last frame
 *
 * Every name is a waitUntil() marker: drag it on the editor timeline to match
 * the voiceover. Starting positions are stored in agentMechanicsV3.meta.
 *
 * Fact check: docs/AGENT_STORY_FACT_CHECK.md
 */
import {Camera, Node, Rect, makeScene2D} from '@motion-canvas/2d';
import {
  Color,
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

import {AgentLoopNode} from '../components/mechanicsV3/AgentLoopNode';
import {createCameraScene} from '../components/mechanics/createCameraScene';
import {HookField} from '../components/mechanicsV3/HookField';
import {RLScorerEngine} from '../components/mechanicsV3/RLScorerEngine';
import {SandboxMatrix} from '../components/mechanicsV3/SandboxMatrix';
import {SwarmBreachPipeline} from '../components/mechanicsV3/SwarmBreachPipeline';
import {Label, zoomLerp} from '../components/mechanics/primitives';
import {copy} from '../components/mechanics/storyCopy';
import {Atmosphere} from '../components/mechanicsV2/Atmosphere';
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

  const camera = createRef<Camera>();
  const hook = createRef<Node>();
  const agentLoop = createRef<AgentLoopNode>();
  const scorer = createRef<RLScorerEngine>();
  const matrix = createRef<SandboxMatrix>();
  const breach = createRef<SwarmBreachPipeline>();
  const field = createSignal(1);
  const clock = createSignal(0);
  const glow = Color.createSignal(mech.cyan);
  const title = createSignal('');
  const note = createSignal('');
  const titleColor = Color.createSignal(mech.text);
  const caption = createRef<Node>();

  view.add(
    <>
      <Atmosphere glow={glow} clock={clock} />
      <Camera ref={camera} scene={createCameraScene(() => camera())} zoom={7}>
        <AgentLoopNode ref={agentLoop} position={ZONES.loop} opacity={0} />
        <RLScorerEngine ref={scorer} position={ZONES.scorer} opacity={0} />
        <SandboxMatrix ref={matrix} position={ZONES.matrix} opacity={0} />
        <SwarmBreachPipeline ref={breach} position={ZONES.breach} opacity={0} />
        <Node ref={hook}>
          <HookField field={field} clock={clock} />
        </Node>
      </Camera>
      {/* Captions stay put while the camera moves underneath. */}
      <Node ref={caption} y={-465} opacity={0}>
        <Rect y={20} width={900} height={118} radius={28} fill={'rgba(9,9,11,0.82)'} />
        <Label fontSize={44} letterSpacing={5} fill={titleColor} text={title} />
        <Label y={48} fontSize={28} letterSpacing={2} fill={mech.muted} text={note} />
      </Node>
    </>,
  );

  yield clock(600, 600, linear);
  yield agentLoop().live();
  yield matrix().live();

  /** Glides to a zone, pulling back a little, and fades out the one left behind. */
  function* travel(from: Node, to: Vector2, zone: Node, color: string, duration = 1.7): ThreadGenerator {
    yield* all(
      camera().centerOn(to, duration, easeInOutCubic),
      chain(
        camera().zoom(0.74, duration / 2, easeInOutCubic, zoomLerp),
        camera().zoom(1, duration / 2, easeInOutCubic, zoomLerp),
      ),
      delay(duration * 0.35, from.opacity(0, duration * 0.45)),
      zone.opacity(1, duration * 0.4),
      caption().opacity(0, 0.3),
      glow(color, duration),
    );
  }

  function* retitle(text: string, small: string, color: string) {
    yield* caption().opacity(0, 0.25);
    title(text);
    note(small);
    titleColor(color);
    yield* caption().opacity(1, 0.35);
  }

  // Zone 1: one sandbox, then thousands, then one agent.
  yield* waitUntil('hook_grid');
  yield* camera().zoom(0.34, 3.6, easeInOutCubic, zoomLerp);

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
  yield* travel(agentLoop(), ZONES.scorer, scorer(), mech.violet);
  yield* retitle(copy.scorer.title, copy.scorer.note, mech.violet);
  yield* scorer().playNormal();

  yield* waitUntil('reward_hacking');
  yield* all(scorer().playRewardHack(), delay(2.6, glow(mech.amber, 1.5)));

  // Zone 3.
  yield* waitUntil('sandbox_prison');
  yield* travel(scorer(), ZONES.matrix, matrix(), mech.cyan);
  yield* matrix().playIsolation();

  yield* waitUntil('artifactory_board');
  yield* all(matrix().playBoard(), delay(0.9, glow(mech.amber, 1.5)));

  // Zone 4.
  yield* waitUntil('scorer_deception');
  yield* travel(matrix(), ZONES.breach, breach(), mech.violet);
  yield* breach().playTrap();

  yield* waitUntil('swarm_attack');
  yield* all(breach().playBreach(), glow(mech.coral, 1.5));

  yield* waitUntil('shutdown_twist');
  yield* all(breach().playStop(), delay(1.6, glow('#3b6fb6', 1)));

  yield* waitUntil('end');
  yield* waitFor(1);
});
