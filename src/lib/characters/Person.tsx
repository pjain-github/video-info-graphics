import {Circle, Line, Node, NodeProps, Path, Rect} from '@motion-canvas/2d';
import {
  Color,
  SimpleSignal,
  ThreadGenerator,
  all,
  createSignal,
  easeInCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  linear,
  waitFor,
} from '@motion-canvas/core';

import {Emotion, Face, emotions} from './emotions';
import {hairPaths} from './hair';
import {Look} from './looks';
import {ArmAngles, Pose, poses} from './poses';

const INK = '#241a3d';
const radians = (degrees: number) => (degrees * Math.PI) / 180;
const darker = (color: string, amount = 0.5) => new Color(color).darken(amount).hex();

export interface PersonProps extends NodeProps {
  look: Look;
  emotion?: Emotion;
  pose?: Pose;
  /** Offsets blinking and breathing so people in a group don't move in sync. */
  seed?: number;
}

/**
 * A vector person with a jointed body. Its position is the point on the ground
 * between its feet, so any person can be placed on any background.
 * Start the ambient motion once per scene with `yield person.live()`.
 */
export class Person extends Node {
  public readonly look: Look;
  private readonly seed: number;

  private readonly clock = createSignal(0);
  private readonly talking = createSignal(0);
  private readonly waving = createSignal(0);
  private readonly stepping = createSignal(0);
  private readonly stride = createSignal(0);
  private readonly direction = createSignal(1);
  private readonly gazeX = createSignal(0);
  private readonly gazeY = createSignal(0);
  private readonly lift = createSignal(0);

  private readonly face = {} as Record<keyof Face, SimpleSignal<number>>;
  private readonly arms: SimpleSignal<number>[][];

  public constructor({look, emotion = 'neutral', pose = 'rest', seed = 0, ...props}: PersonProps) {
    super(props);
    this.look = look;
    this.seed = seed;

    for (const key of Object.keys(emotions.neutral) as (keyof Face)[]) {
      this.face[key] = createSignal(emotions[emotion][key]);
    }
    this.arms = [poses[pose].left, poses[pose].right].map(angles =>
      angles.map(angle => createSignal(angle)),
    );

    this.build();
  }

  // ---------------------------------------------------------------- actions

  /** Breathing, blinking and the clock behind talking and tears. */
  public *live(): ThreadGenerator {
    yield* this.clock(600, 600, linear);
  }

  /** Blends the face and posture into an emotion. */
  public *emote(name: Emotion, duration = 0.35): ThreadGenerator {
    const target = emotions[name];
    yield* all(
      ...(Object.keys(target) as (keyof Face)[]).map(key =>
        this.face[key](target[key], duration, easeInOutCubic),
      ),
    );
  }

  public *pose(name: Pose, duration = 0.45): ThreadGenerator {
    yield* all(
      ...this.arm(0, poses[name].left, duration),
      ...this.arm(1, poses[name].right, duration),
    );
  }

  /** Moves the mouth for the given number of seconds. */
  public *talk(seconds: number): ThreadGenerator {
    yield* this.talking(1, 0.12);
    yield* waitFor(Math.max(0, seconds - 0.24));
    yield* this.talking(0, 0.12);
  }

  /** Raises the right hand, waves, and puts it down again. */
  public *wave(seconds = 1.6): ThreadGenerator {
    yield* this.pose('wave', 0.3);
    yield* this.waving(1, 0.15);
    yield* waitFor(Math.max(0, seconds - 0.8));
    yield* this.waving(0, 0.15);
    yield* this.pose('rest', 0.35);
  }

  /** Walks to a new horizontal position. */
  public *walkTo(x: number, duration = 1.5): ThreadGenerator {
    this.direction(x >= this.x() ? 1 : -1);
    // Two steps per second; the phase is a whole number so both feet land.
    const steps = Math.max(1, Math.round(duration * 2));
    this.stride(0);
    yield* all(
      this.x(x, duration, linear),
      this.stride(steps / 2, duration, linear),
      this.walkBlend(duration),
      this.gazeX(this.direction() * 0.8, 0.25),
    );
    yield* this.gazeX(0, 0.2);
  }

  /** Looks around: each value ranges from -1 to 1. */
  public *glance(x: number, y = 0, duration = 0.3): ThreadGenerator {
    yield* all(this.gazeX(x, duration), this.gazeY(y, duration));
  }

  public *jump(height = 90): ThreadGenerator {
    yield* this.lift(-height, 0.26, easeOutCubic);
    yield* this.lift(0, 0.24, easeInCubic);
    yield* this.lift(14, 0.07);
    yield* this.lift(0, 0.18, easeOutBack);
  }

  private *walkBlend(duration: number): ThreadGenerator {
    const ramp = Math.min(0.2, duration / 4);
    yield* this.stepping(1, ramp);
    yield* waitFor(duration - ramp * 2);
    yield* this.stepping(0, ramp);
  }

  private arm(side: number, [upper, fore]: ArmAngles, duration: number) {
    return [
      this.arms[side][0](upper, duration, easeInOutCubic),
      this.arms[side][1](fore, duration, easeInOutCubic),
    ];
  }

  // ---------------------------------------------------------------- drawing

  private breath() {
    return Math.sin((this.clock() + this.seed) * Math.PI * 0.75) * 3;
  }

  private bob() {
    return -Math.abs(Math.sin(this.stride() * Math.PI * 2)) * 10 * this.stepping();
  }

  private build() {
    const {body, hairStyle, hair} = this.look;
    const hipY = -body.legs;
    const shoulderY = -body.torso;
    const headY = () => shoulderY - 82 * body.head + this.face.headDrop() + this.breath() * 0.6;
    const headProps = {
      y: headY,
      scale: body.head,
      rotation: () => this.face.headTilt() + this.gazeX() * 2,
    };

    // Soft contact shadow, which stays on the ground during jumps.
    this.add(
      <Circle
        size={() => [body.shoulders * 1.35 * (1 + this.lift() / 400), 30]}
        fill={'#000000'}
        opacity={0.18}
      />,
    );

    const root = (<Node y={() => this.lift() + this.bob()} />) as Node;
    this.add(root);

    const upper = (<Node y={() => hipY - this.breath() * 0.5} />) as Node;
    const back = (<Node y={() => hipY - this.breath() * 0.5} />) as Node;
    if (hairPaths[hairStyle].back) {
      back.add(
        <Node {...headProps}>
          <Path data={hairPaths[hairStyle].back} fill={darker(hair, 0.25)} />
        </Node>,
      );
    }
    root.add(back);
    this.drawLegs(root);
    root.add(upper);

    // Neck sits behind the torso so the collar covers its base.
    upper.add(<Rect y={shoulderY - 8} width={44 * body.head} height={66} radius={20} fill={this.look.skinShade} />);
    this.drawTorso(upper);

    const head = (<Node {...headProps} />) as Node;
    upper.add(head);
    this.drawHead(head);

    this.drawArm(upper, 0, -1);
    this.drawArm(upper, 1, 1);
  }

  private drawLegs(root: Node) {
    const {body, outfit, skin} = this.look;
    const hipY = -body.legs;

    const sides = [-1, 1].map(side => {
      const phase = () => this.stride() * Math.PI * 2 + (side > 0 ? Math.PI : 0);
      const foot = (): [number, number] => [
        side * body.hips * 0.3 + Math.cos(phase()) * 30 * this.direction() * this.stepping(),
        -14 - Math.max(0, Math.sin(phase())) * 42 * this.stepping(),
      ];
      const hip: [number, number] = [side * body.hips * 0.24, hipY];
      const knee = (): [number, number] => {
        const [x, y] = foot();
        const raised = Math.max(0, -14 - y);
        return [(hip[0] + x) / 2 + raised * 0.55 * this.direction(), (hipY + y) / 2];
      };
      return {side, hip, knee, foot};
    });

    for (const {side, hip, knee, foot} of sides) {
      const bare = outfit.bottom !== 'trousers';
      root.add(
        <Line
          points={() => [hip, knee(), foot()]}
          radius={30}
          lineWidth={bare ? body.limb * 0.72 : body.limb}
          lineCap="round"
          lineJoin="round"
          stroke={bare ? skin : side > 0 ? darker(outfit.bottomColor, 0.3) : outfit.bottomColor}
        />,
      );
      if (outfit.bottom === 'shorts') {
        root.add(
          <Line
            points={() => {
              const [x, y] = knee();
              return [hip, [hip[0] + (x - hip[0]) * 0.75, hip[1] + (y - hip[1]) * 0.75]];
            }}
            lineWidth={body.limb * 1.08}
            stroke={side > 0 ? darker(outfit.bottomColor, 0.3) : outfit.bottomColor}
          />,
        );
      }
      // Shoe: a rounded wedge pointing slightly outward.
      root.add(
        <Node position={foot}>
          <Rect x={side * 10} y={4} width={body.limb + 20} height={30} radius={[18, 18, 10, 10]} fill={outfit.shoes} />
          <Rect x={side * 10} y={15} width={body.limb + 20} height={8} radius={4} fill={INK} opacity={0.35} />
        </Node>,
      );
    }

    if (outfit.bottom === 'skirt') {
      const w = body.hips / 2;
      root.add(
        <Path
          y={hipY}
          data={`M ${-w} -10 L ${w} -10 L ${w + 8} ${body.legs * 0.5} Q 0 ${body.legs * 0.56} ${-w - 8} ${body.legs * 0.5} Z`}
          fill={outfit.bottomColor}
        />,
      );
    } else {
      // Waist piece joins the two legs.
      root.add(<Rect y={hipY + 6} width={body.hips * 0.98} height={46} radius={18} fill={outfit.bottomColor} />);
    }
  }

  private drawTorso(upper: Node) {
    const {body, outfit} = this.look;
    const s = body.shoulders / 2;
    const h = body.hips / 2 + 4;
    const top = -body.torso;
    const shape = `M ${-s} ${top + 44} Q ${-s} ${top} ${-s + 46} ${top} L ${s - 46} ${top} Q ${s} ${top} ${s} ${top + 44} L ${h} -6 Q ${h} 10 ${h - 16} 10 L ${-h + 16} 10 Q ${-h} 10 ${-h} -6 Z`;

    if (outfit.top === 'hoodie') {
      upper.add(<Circle y={top + 6} size={[body.shoulders * 0.82, 76]} fill={darker(outfit.topColor)} />);
    }

    const base = outfit.top === 'dungarees' ? outfit.shirt! : outfit.topColor;
    upper.add(<Path data={shape} fill={base} />);
    // The signature one-sided shade.
    upper.add(
      <Path
        data={`M ${s * 0.45} ${top} L ${s - 46} ${top} Q ${s} ${top} ${s} ${top + 44} L ${h} -6 Q ${h} 10 ${h - 16} 10 L ${h * 0.4} 10 Z`}
        fill={'#000000'}
        opacity={0.13}
      />,
    );

    if (outfit.top === 'tee' || outfit.top === 'sweater') {
      upper.add(<Path data={`M -30 ${top} Q 0 ${top + 34} 30 ${top} Z`} fill={this.look.skin} />);
      upper.add(<Path data={`M -34 ${top} Q 0 ${top + 40} 34 ${top}`} stroke={darker(outfit.topColor)} lineWidth={9} lineCap="round" />);
    }
    if (outfit.top === 'sweater') {
      upper.add(<Rect y={-6} width={body.hips + 4} height={24} radius={10} fill={darker(outfit.topColor)} />);
      upper.add(<Circle y={top + 52} size={16} fill={outfit.accent} />);
    }
    if (outfit.top === 'blazer') {
      upper.add(<Path data={`M -34 ${top} L 34 ${top} L 0 ${top + 104} Z`} fill={outfit.shirt} />);
      if (outfit.bottom === 'trousers') {
        upper.add(<Path data={`M -9 ${top + 8} L 9 ${top + 8} L 7 ${top + 24} L 14 ${top + 78} L 0 ${top + 98} L -14 ${top + 78} L -7 ${top + 24} Z`} fill={outfit.accent} />);
      } else {
        upper.add(<Circle y={top + 34} size={14} fill={outfit.accent} />);
      }
      for (const side of [-1, 1]) {
        upper.add(
          <Path
            data={`M ${side * 34} ${top} L ${side * 52} ${top + 40} L ${side * 34} ${top + 48} L 0 ${top + 108} Z`}
            fill={darker(outfit.topColor)}
          />,
        );
      }
      upper.add(<Circle y={-52} size={13} fill={'#ffffff'} opacity={0.5} />);
    }
    if (outfit.top === 'hoodie') {
      upper.add(<Path data={`M -38 ${top} Q 0 ${top + 46} 38 ${top}`} stroke={darker(outfit.topColor)} lineWidth={14} lineCap="round" />);
      for (const x of [-16, 16]) {
        upper.add(<Line points={[[x, top + 24], [x * 1.15, top + 72]]} stroke={outfit.accent} lineWidth={6} lineCap="round" />);
      }
      upper.add(<Path data={`M -34 -50 L 34 -50 L 46 -8 L -46 -8 Z`} fill={darker(outfit.topColor, 0.35)} />);
    }
    if (outfit.top === 'dungarees') {
      upper.add(<Path data={`M -28 ${top} Q 0 ${top + 30} 28 ${top} Z`} fill={this.look.skin} />);
      upper.add(<Rect y={-34} width={body.hips + 2} height={78} radius={14} fill={outfit.topColor} />);
      upper.add(<Rect y={top + 78} width={body.shoulders * 0.55} height={66} radius={12} fill={outfit.topColor} />);
      for (const side of [-1, 1]) {
        upper.add(<Line points={[[side * s * 0.7, top + 6], [side * s * 0.4, top + 56]]} stroke={outfit.topColor} lineWidth={17} lineCap="round" />);
        upper.add(<Circle x={side * s * 0.4} y={top + 58} size={15} fill={outfit.accent} />);
      }
    }
  }

  private drawArm(upper: Node, index: number, side: number) {
    const {body, outfit, skin} = this.look;
    const shoulder: [number, number] = [side * (body.shoulders / 2 - 17), -body.torso + 30];
    const [a, b] = this.arms[index];
    const swing = () =>
      Math.sin(this.stride() * Math.PI * 2) * 14 * this.stepping() * side * this.direction();
    const waveOffset = () =>
      side > 0 ? Math.sin(this.clock() * Math.PI * 5) * 24 * this.waving() : 0;
    // A small gesture while talking.
    const gesture = () => Math.sin(this.clock() * 5 + side * 2) * 6 * this.talking();

    const elbow = (): [number, number] => [
      shoulder[0] + side * Math.sin(radians(a() + swing())) * body.arm,
      shoulder[1] + Math.cos(radians(a() + swing())) * body.arm,
    ];
    const hand = (): [number, number] => {
      const [x, y] = elbow();
      const angle = radians(b() + swing() + waveOffset() + gesture());
      return [x + side * Math.sin(angle) * body.arm * 0.92, y + Math.cos(angle) * body.arm * 0.92];
    };
    const along = (from: [number, number], to: [number, number], t: number): [number, number] => [
      from[0] + (to[0] - from[0]) * t,
      from[1] + (to[1] - from[1]) * t,
    ];

    const width = body.limb * 0.7;
    const sleeveColor = outfit.top === 'dungarees' ? outfit.shirt! : outfit.topColor;

    upper.add(
      <Line points={() => [shoulder, elbow(), hand()]} radius={26} stroke={skin} lineWidth={width * 0.78} lineCap="round" lineJoin="round" />,
    );
    upper.add(
      <Line
        points={() =>
          outfit.sleeve === 'long'
            ? [shoulder, elbow(), along(elbow(), hand(), 0.8)]
            : [shoulder, along(shoulder, elbow(), 0.7)]
        }
        radius={26}
        stroke={darker(sleeveColor, side > 0 ? 0.55 : 0.22)}
        lineWidth={width * 1.08}
        lineJoin="round"
      />,
    );
    upper.add(<Circle position={shoulder} size={width * 1.08} fill={darker(sleeveColor, side > 0 ? 0.55 : 0.22)} />);
    upper.add(<Circle position={hand} size={width * 1.02} fill={skin} />);
  }

  private drawHead(head: Node) {
    const {skin, skinShade, hair, hairStyle, glasses} = this.look;
    const face = this.face;
    const shiftX = () => this.gazeX() * 7;
    const shiftY = () => this.gazeY() * 4 + face.headDrop() * 0.2;

    for (const side of [-1, 1]) {
      head.add(<Circle x={side * 70} y={8} size={32} fill={side > 0 ? skinShade : skin} />);
    }
    head.add(
      <Rect width={140} height={150} radius={[68, 68, 66, 66]} fill={skin} clip>
        <Circle x={92} y={4} size={[92, 190]} fill={skinShade} opacity={0.55} />
        <Rect width={150} height={160} fill={'#ff2f45'} opacity={() => face.anger() * 0.22} />
      </Rect>,
    );

    const features = (<Node x={shiftX} y={shiftY} />) as Node;
    head.add(features);

    const blinking = () => ((this.clock() + this.seed * 0.7) % 3.1 > 2.97 ? 0.12 : 1);
    for (const side of [-1, 1]) {
      features.add(
        <Circle x={side * 52} y={30} size={[28, 16]} fill={'#ff5c7a'} opacity={face.blush} />,
      );
      features.add(
        <Node x={() => side * 29 + this.gazeX() * 4} y={() => 2 + this.gazeY() * 4}>
          <Node scale={() => [1, face.eyes() * blinking()]}>
            <Circle size={[19, 27]} fill={INK} />
            <Circle x={4} y={-6} size={7} fill={'#ffffff'} />
          </Node>
        </Node>,
      );
      features.add(
        <Line
          points={() => [
            [side * 15, -27 + face.browInner()],
            [side * 30, -33 + (face.browInner() + face.browOuter()) / 2],
            [side * 45, -27 + face.browOuter()],
          ]}
          radius={14}
          stroke={darker(hair, 0.2)}
          lineWidth={9}
          lineCap="round"
        />,
      );
    }
    // Nose.
    features.add(<Path data="M 2 12 Q 12 26 -3 27" stroke={skinShade} lineWidth={6} lineCap="round" />);

    // Mouth: two curves that form a line when closed and a shape when open.
    const mouth = () => {
      const chatter = this.talking() * Math.abs(Math.sin(this.clock() * 13) * Math.sin(this.clock() * 4.3 + 1));
      const open = Math.min(1, face.open() * (1 - 0.5 * this.talking()) + chatter * 0.8);
      const half = face.mouthWidth() / 2;
      const smile = face.smile();
      const corner = 46 - smile * 5;
      const roundness = Math.max(0, 1 - Math.abs(smile));
      const upperCurve = corner + smile * 15 - open * roundness * 22;
      const lowerCurve = corner + smile * 17 + open * 34;
      return `M ${-half} ${corner} Q 0 ${upperCurve} ${half} ${corner} Q 0 ${lowerCurve} ${-half} ${corner} Z`;
    };
    features.add(<Path data={mouth} fill={'#7a2142'} stroke={INK} lineWidth={6} lineCap="round" lineJoin="round" />);

    // Tear that rolls down the cheek while sad.
    features.add(
      <Path
        x={-40}
        y={() => 22 + ((this.clock() * 0.8) % 1) * 34}
        data="M 0 -12 C 12 4 10 14 0 14 C -10 14 -12 4 0 -12 Z"
        fill="#7fd4ff"
        opacity={() => face.tear() * (1 - ((this.clock() * 0.8) % 1) * 0.7)}
      />,
    );

    if (glasses) {
      for (const side of [-1, 1]) {
        features.add(<Rect x={side * 30} y={2} width={46} height={42} radius={16} stroke={INK} lineWidth={5} />);
      }
      features.add(<Line points={[[-7, -2], [7, -2]]} stroke={INK} lineWidth={5} />);
    }

    head.add(<Path data={hairPaths[hairStyle].front} fill={hair} />);
    head.add(<Path data="M -42 -70 Q -16 -86 18 -82" stroke={'#ffffff'} opacity={0.14} lineWidth={9} lineCap="round" />);
    if (hairStyle === 'ponytail') {
      head.add(<Circle x={62} y={-58} size={26} fill={this.look.outfit.accent} />);
    }

    // Comic "anger mark".
    head.add(
      <Node position={[86, -86]} scale={() => face.anger() * (1 + Math.sin(this.clock() * 12) * 0.08)}>
        {[0, 90, 180, 270].map(angle => (
          <Node rotation={angle}>
            <Path data="M 7 -26 Q 7 -7 26 -7" stroke="#ff3d57" lineWidth={9} lineCap="round" />
          </Node>
        ))}
      </Node>,
    );
  }
}
