import {Circle, Line, Node, NodeProps, Rect, Spline} from '@motion-canvas/2d';
import {
  ThreadGenerator,
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutBack,
  linear,
  loop,
} from '@motion-canvas/core';

import {mech} from '../../theme/mechanicsTheme';
import {Card, Label, Packet, Pill, TabularNumber} from '../mechanics/primitives';

const TOOLS = [
  {name: 'SHELL', x: -210, y: -150},
  {name: 'CODE', x: 210, y: -150},
  {name: 'BROWSER', x: -210, y: 150},
  {name: 'FILES', x: 210, y: 150},
] as const;

/**
 * Zone 1: "Chatbots vs. Agents (Brain + Hands)".
 * Left side shows a passive prompt->reply->dormant chatbot; right side shows
 * an autonomous brain core extending 4 tool arms with a live step counter.
 */
export class AgentBrainHands extends Node {
  private readonly chatBox = createRef<Node>();
  private readonly chatIn = createRef<Spline>();
  private readonly chatOut = createRef<Spline>();
  private readonly chatInP = createSignal(0);
  private readonly chatOutP = createSignal(0);
  private readonly chatStatus = createSignal('WAITING');
  private readonly chatDim = createSignal(1);

  private readonly ringAngle = createSignal(0);
  private readonly armExtend = createSignal(0);
  private readonly armSplines = TOOLS.map(() => createRef<Spline>());
  private readonly armPackets = TOOLS.map(() => createSignal(0));
  private readonly steps = createSignal(0);
  private readonly phaseIndex = createSignal(0);

  public constructor(props?: NodeProps) {
    super(props);

    const phases = ['THINK', 'ACT', 'ADAPT'] as const;

    this.add(
      <>
        {/* Left: Passive Chatbot */}
        <Node ref={this.chatBox} x={-460} opacity={this.chatDim}>
          <Card width={520} height={600}>
            <Label y={-245} text="CHATBOT" fill={mech.muted} fontSize={26} />
            <Pill y={-165} label="PROMPT" color={mech.cyan} fontSize={20} />
            <Spline
              ref={this.chatIn}
              points={[[0, -135], [0, -55]]}
              stroke={mech.border}
              lineWidth={3}
            />
            <Circle size={120} fill={mech.background} stroke={mech.border} lineWidth={3}>
              <Label text="LLM" fill={mech.muted} fontSize={26} />
            </Circle>
            <Spline
              ref={this.chatOut}
              points={[[0, 55], [0, 135]]}
              stroke={mech.border}
              lineWidth={3}
            />
            <Pill y={165} label="REPLY" color={mech.muted} fontSize={20} />
            <Pill y={240} label={this.chatStatus} color={mech.dead} fontSize={20} />
            <Packet path={() => this.chatIn()} progress={this.chatInP} color={mech.cyan} size={18} />
            <Packet path={() => this.chatOut()} progress={this.chatOutP} color={mech.muted} size={18} />
          </Card>
        </Node>

        {/* Right: Autonomous Agent (Brain + Hands) */}
        <Node x={270}>
          <Card width={840} height={600} stroke={mech.cyan}>
            <Label y={-245} text="AGENT: BRAIN + HANDS" fill={mech.cyan} fontSize={26} />

            {/* Articulated tool arms */}
            {TOOLS.map((tool, i) => (
              <Node>
                <Spline
                  ref={this.armSplines[i]}
                  points={() => [
                    [0, 0],
                    [tool.x * 0.55 * this.armExtend(), tool.y * 0.25 * this.armExtend()],
                    [tool.x * this.armExtend(), tool.y * this.armExtend()],
                  ]}
                  stroke={mech.cyan}
                  lineWidth={3}
                  opacity={() => 0.25 + 0.55 * this.armExtend()}
                />
                <Rect
                  x={() => tool.x * this.armExtend()}
                  y={() => tool.y * this.armExtend()}
                  width={150}
                  height={56}
                  radius={12}
                  fill={mech.background}
                  stroke={mech.cyan}
                  lineWidth={2}
                  scale={this.armExtend}
                >
                  <Label text={tool.name} fill={mech.cyan} fontSize={22} />
                </Rect>
                <Packet path={() => this.armSplines[i]()} progress={this.armPackets[i]} color={mech.cyan} size={18} />
              </Node>
            ))}

            {/* Rotating orbital rings around the Brain Core */}
            <Circle
              size={220}
              stroke={mech.violet}
              lineWidth={2}
              lineDash={[14, 10]}
              rotation={this.ringAngle}
              opacity={0.75}
            />
            <Circle
              size={170}
              stroke={mech.cyan}
              lineWidth={2}
              lineDash={[8, 12]}
              rotation={() => -this.ringAngle() * 1.4}
              opacity={0.6}
            />
            <Circle size={128} fill={mech.background} stroke={mech.cyan} lineWidth={4} shadowColor={mech.cyan} shadowBlur={24}>
              <Label text="BRAIN" fill={mech.text} fontSize={26} />
            </Circle>

            {/* Bottom status bar: phase + live action counter */}
            <Node y={240}>
              {phases.map((phase, i) => (
                <Pill
                  x={-260 + i * 145}
                  label={phase}
                  color={mech.cyan}
                  fontSize={18}
                  opacity={() => (this.phaseIndex() === i ? 1 : 0.3)}
                />
              ))}
              <Label x={175} y={-2} text="ACTIONS" fill={mech.muted} fontSize={18} />
              <TabularNumber
                x={290}
                y={0}
                value={() => `${Math.round(this.steps())}`}
                fontSize={36}
                color={mech.cyan}
              />
            </Node>
            <Line points={[[-360, 200], [360, 200]]} stroke={mech.border} lineWidth={2} />
          </Card>
        </Node>
      </>,
    );
  }

  public *live(): ThreadGenerator {
    yield loop(() => this.ringAngle(this.ringAngle() + 360, 12, linear));
  }

  public *playChatbot(): ThreadGenerator {
    yield* this.chatInP(1, 0.7, easeInOutCubic);
    this.chatInP(0);
    yield* this.chatOutP(1, 0.7, easeInOutCubic);
    this.chatOutP(0);
    this.chatStatus('DORMANT');
    yield* this.chatDim(0.32, 0.6);
  }

  public *playAgent(cycles = 4): ThreadGenerator {
    yield* this.armExtend(1, 0.8, easeOutBack);
    for (let c = 0; c < cycles; c++) {
      this.phaseIndex(c % 3);
      const i = c % TOOLS.length;
      const next = (c + 1) % TOOLS.length;
      yield* all(
        this.steps(this.steps() + 18, 0.9, linear),
        this.armPackets[i](1, 0.55, easeInOutCubic),
        delay(0.25, this.armPackets[next](1, 0.55, easeInOutCubic)),
      );
      this.armPackets[i](0);
      this.armPackets[next](0);
    }
  }
}
