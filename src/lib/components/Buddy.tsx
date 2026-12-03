import {Circle, Line, Node, NodeProps} from '@motion-canvas/2d';
import {
  Reference,
  ThreadGenerator,
  all,
  createRef,
  easeInCubic,
  easeOutBack,
  easeOutCubic,
  waitFor,
} from '@motion-canvas/core';

import {colors} from '../theme';

export interface BuddyProps extends NodeProps {
  color?: string;
  /** Adds a mouth and eyebrows, needed for `surprise()` and `smile()`. */
  expressive?: boolean;
}

/** A round mascot with big eyes: the "viewer" who guides the story. */
export class Buddy extends Node {
  private readonly eyes: Reference<Node>[] = [createRef<Node>(), createRef<Node>()];
  private readonly pupils: Reference<Circle>[] = [createRef<Circle>(), createRef<Circle>()];

  private readonly brows = createRef<Node>();
  private readonly grin = createRef<Circle>();
  private readonly gasp = createRef<Circle>();

  public constructor({color = colors.orange, expressive = false, ...props}: BuddyProps) {
    super(props);

    this.add(<Circle size={220} fill={color} />);
    this.add(<Circle size={[150, 90]} y={55} fill={colors.white} opacity={0.25} />);

    [-42, 42].forEach((x, i) => {
      this.add(
        <Node ref={this.eyes[i]} x={x} y={-20}>
          <Circle size={62} fill={colors.white} />
          <Circle ref={this.pupils[i]} size={28} fill={colors.ink} />
        </Node>,
      );
    });

    if (expressive) {
      this.add(
        <Node ref={this.brows} y={-66}>
          {[-42, 42].map(x => (
            <Line
              points={[[x - 20, 0], [x + 20, 0]]}
              stroke={colors.ink}
              lineWidth={10}
              lineCap="round"
            />
          ))}
        </Node>,
      );
      // An arc for the smile and an oval for the surprised "oh!".
      this.add(
        <Circle
          ref={this.grin}
          y={24}
          size={[76, 62]}
          startAngle={20}
          endAngle={160}
          stroke={colors.ink}
          lineWidth={11}
          lineCap="round"
        />,
      );
      this.add(<Circle ref={this.gasp} y={46} size={[34, 44]} fill={colors.ink} scale={0} />);
    }
  }

  /** Raised brows and an open mouth. Requires `expressive`. */
  public *surprise(duration = 0.25): ThreadGenerator {
    yield* all(
      this.brows().y(-82, duration, easeOutBack),
      this.grin().opacity(0, duration / 2),
      this.gasp().scale(1, duration, easeOutBack),
    );
  }

  /** Relaxed brows and a smile. Requires `expressive`. */
  public *smile(duration = 0.25): ThreadGenerator {
    yield* all(
      this.brows().y(-66, duration),
      this.gasp().scale(0, duration),
      this.grin().opacity(1, duration),
    );
  }

  /** Jump with squash and stretch. */
  public *hop(height = 90): ThreadGenerator {
    const ground = this.y();
    const size = this.scale();
    yield* this.scale([size.x * 1.18, size.y * 0.82], 0.12);
    yield* all(
      this.y(ground - height, 0.22, easeOutCubic),
      this.scale([size.x * 0.9, size.y * 1.12], 0.14),
    );
    yield* all(
      this.y(ground, 0.2, easeInCubic),
      this.scale(size, 0.2),
    );
    yield* this.scale([size.x * 1.14, size.y * 0.86], 0.08);
    yield* this.scale(size, 0.18, easeOutBack);
  }

  public *blink(): ThreadGenerator {
    yield* all(...this.eyes.map(eye => eye().scale.y(0.1, 0.08)));
    yield* all(...this.eyes.map(eye => eye().scale.y(1, 0.08)));
  }

  /** Blinks forever. Run in the background with `yield buddy.idle()`. */
  public *idle(interval = 2.4): ThreadGenerator {
    while (true) {
      yield* waitFor(interval);
      yield* this.blink();
    }
  }

  /** Moves the pupils; each value ranges from -1 to 1. */
  public *look(x: number, y: number, duration = 0.3): ThreadGenerator {
    yield* all(
      ...this.pupils.map(pupil => pupil().position([x * 14, y * 14], duration)),
    );
  }
}
