import {Circle, Node, NodeProps, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  Vector2,
  all,
  createRef,
  createSignal,
  easeInOutCubic,
  easeOutBack,
  linear,
  waitFor,
} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {AgentDot, Card, Label, Packet, Pill, TabularNumber, quadratic} from './primitives';
import {copy} from './storyCopy';

const CORE = new Vector2(380, -10);
const ORBIT = 255;

/** Left: a chatbot answers once and stops. Right: an agent keeps looping. */
export class AgentLoopNode extends Node {
  private readonly clock = createSignal(0);
  private readonly cycle = createSignal(0); // whole number = one tool call
  private readonly running = createSignal(0);
  private readonly hours = createSignal(0);
  private readonly promptIn = createSignal(0);
  private readonly replyOut = createSignal(0);
  private readonly chatbot = createRef<Node>();
  private readonly agent = createRef<Node>();
  private readonly idle = createRef<Node>();

  public constructor(props: NodeProps) {
    super(props);
    this.add(this.buildChatbot());
    this.add(this.buildAgent());
  }

  public *live(): ThreadGenerator {
    yield* this.clock(600, 600, linear);
  }

  /** One prompt in, one reply out, then it goes quiet. */
  public *playChatbot(): ThreadGenerator {
    yield* this.chatbot().opacity(1, 0.3);
    yield* this.promptIn(1, 0.9, easeInOutCubic);
    yield* waitFor(0.35);
    yield* this.replyOut(1, 0.9, easeInOutCubic);
    yield* all(this.chatbot().opacity(0.3, 0.5), this.idle().scale(1, 0.35, easeOutBack));
  }

  /** The agent cycles Plan, Act, Observe while the clock runs to 72 hours. */
  public *playAgent(seconds = 5): ThreadGenerator {
    yield* all(this.agent().opacity(1, 0.4), this.running(1, 0.4));
    // Keeps looping in the background, so pauses on the timeline stay alive.
    yield this.cycle(840, 600, linear);
    yield* this.hours(72, seconds, easeInOutCubic);
  }

  private beat() {
    return (Math.sin(this.clock() * 4) + 1) / 2;
  }

  private tool(index: number) {
    const angle = -Math.PI * 0.75 + (index * Math.PI) / 2 + Math.sin(this.clock() * 0.5) * 0.12;
    return CORE.add(new Vector2(Math.cos(angle), Math.sin(angle)).scale(ORBIT));
  }

  private control(index: number) {
    const to = this.tool(index);
    const middle = CORE.add(to).scale(0.5);
    return middle.add(to.sub(CORE).perpendicular.scale(0.22));
  }

  private buildChatbot() {
    const input = (
      <Spline points={[[-790, -10], [-650, -10], [-530, -10]]} smoothness={0} stroke={mech.border} lineWidth={5} />
    ) as Spline;
    const output = (
      <Spline points={[[-440, 90], [-440, 180], [-440, 270]]} smoothness={0} stroke={mech.border} lineWidth={5} />
    ) as Spline;

    return (
      <Node ref={this.chatbot}>
        <Label x={-440} y={-390} fontSize={42} text={copy.loop.chatbot} />
        {input}
        {output}
        <Circle x={-440} y={-10} size={180} fill={mech.surface} stroke={mech.cyan} lineWidth={3} />
        <Label x={-440} y={-10} fontSize={46} text={copy.loop.core} />
        <Packet path={() => input} progress={this.promptIn} color={mech.cyan} />
        <Packet path={() => output} progress={this.replyOut} color={mech.cyan} />
        <Label x={-700} y={-55} fontSize={24} fill={mech.muted} text={copy.loop.prompt} />
        <Label x={-360} y={230} fontSize={24} fill={mech.muted} text={copy.loop.reply} />
        <Node ref={this.idle} position={[-440, 340]} scale={0}>
          <Pill label={copy.loop.idle} color={mech.muted} />
        </Node>
      </Node>
    );
  }

  private buildAgent() {
    const phase = () => Math.floor((this.cycle() % 1) * 3);
    const active = () => Math.floor(this.cycle()) % 4;
    const lit = (index: number) => this.running() > 0.5 && active() === index;

    return (
      <Node ref={this.agent} opacity={0.12}>
        <Label x={CORE.x} y={-410} fontSize={42} text={copy.loop.agent} />
        {copy.loop.tools.map((_, i) => (
          <Spline
            points={() => [CORE, this.control(i), this.tool(i)]}
            stroke={() => (lit(i) ? mech.cyan : mech.border)}
            lineWidth={4}
            shadowColor={mech.cyan}
            shadowBlur={() => (lit(i) ? 18 : 0)}
          />
        ))}
        <Circle position={CORE} size={() => 190 + this.beat() * 12 * this.running()} fill={mech.surface} stroke={mech.cyan} lineWidth={4} shadowColor={mech.cyan} shadowBlur={() => 30 * this.running()} />
        <Label position={CORE} fontSize={46} text={copy.loop.core} />
        {copy.loop.tools.map((name, i) => (
          <Node position={() => this.tool(i)}>
            <Card width={170} height={84} stroke={() => (lit(i) ? mech.cyan : mech.border)}>
              <Label fontSize={30} text={name} />
            </Card>
          </Node>
        ))}
        {/* Out to a tool to act, then back to the core with what it saw. */}
        <AgentDot
          size={20}
          opacity={() => this.running()}
          position={() => {
            const t = this.cycle() % 1;
            const along = t < 0.5 ? t * 2 : 2 - t * 2;
            return quadratic(CORE, this.control(active()), this.tool(active()), along);
          }}
        />
        {copy.loop.phases.map((name, i) => (
          <Label
            x={CORE.x + (i - 1) * 210}
            y={330}
            fontSize={30}
            fill={() => (this.running() > 0.5 && phase() === i ? mech.cyan : mech.muted)}
            text={name}
          />
        ))}
        <Label x={CORE.x - 90} y={420} fontSize={24} fill={mech.muted} text={copy.loop.uptime} />
        <TabularNumber x={CORE.x + 50} y={420} fontSize={52} value={() => `${String(Math.round(this.hours())).padStart(2, '0')}h`} />
      </Node>
    );
  }
}
