import {Shape, ShapeProps, Spline} from '@motion-canvas/2d';
import {SimpleSignal, Vector2} from '@motion-canvas/core';

export interface ParticleSwarmProps extends ShapeProps {
  track: () => Spline;
  /** Advances the stream. Stop changing it and the swarm freezes. */
  flow: SimpleSignal<number>;
  /** Fraction of particles released so far, 0 to 1. */
  released: SimpleSignal<number>;
  count?: number;
}

const SAMPLES = 160;

/** Hundreds of particles drawn as one shape, streaming along a spline. */
export class ParticleSwarm extends Shape {
  private readonly track: () => Spline;
  private readonly flow: SimpleSignal<number>;
  private readonly released: SimpleSignal<number>;
  private readonly count: number;
  private samples: {at: Vector2; across: Vector2}[] | null = null;

  public constructor({track, flow, released, count = 700, ...props}: ParticleSwarmProps) {
    super(props);
    this.track = track;
    this.flow = flow;
    this.released = released;
    this.count = count;
  }

  protected override getPath(): Path2D {
    this.samples ??= Array.from({length: SAMPLES + 1}, (_, i) => {
      const point = this.track().getPointAtPercentage(i / SAMPLES);
      return {at: point.position, across: point.normal};
    });

    const path = new Path2D();
    const visible = Math.floor(this.released() * this.count);
    for (let i = 0; i < visible; i++) {
      // Fixed pseudo-random values keep every render identical.
      const speed = 0.75 + ((i * 37) % 101) / 200;
      const along = (this.flow() * speed + i * 0.618034) % 1;
      const spread = (((i * 53) % 61) - 30) * 0.95;
      const sample = this.samples[Math.floor(along * SAMPLES)];
      const x = sample.at.x + sample.across.x * spread;
      const y = sample.at.y + sample.across.y * spread;
      path.moveTo(x + 3, y);
      path.arc(x, y, 3, 0, Math.PI * 2);
    }
    return path;
  }
}
