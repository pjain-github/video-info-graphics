import {Line, LineProps} from '@motion-canvas/2d';
import {SignalValue, SimpleSignal, Vector2} from '@motion-canvas/core';

export interface WaveProps extends LineProps {
  from: [number, number];
  to: [number, number];
  /** 0 = not started, 1 = the whole wave has passed the end point. */
  progress: SimpleSignal<number>;
  wavelength: number;
  amplitude?: number;
  /** Visible length of the wave packet. */
  length?: number;
  stroke: SignalValue<string>;
}

/** A packet of light travelling from one point to another as a sine wave. */
export function Wave({from, to, progress, wavelength, amplitude = 26, length = 420, ...props}: WaveProps) {
  const start = new Vector2(from);
  const path = new Vector2(to).sub(start);
  const distance = path.magnitude;
  const along = path.normalized;
  const across = along.perpendicular;

  const points = () => {
    const head = progress() * (distance + length);
    const first = Math.max(0, head - length);
    const last = Math.min(distance, head);
    if (last - first < 1) return [Vector2.zero, Vector2.zero];

    const count = Math.ceil((last - first) / 6) + 1;
    return Array.from({length: count}, (_, i) => {
      const d = first + ((last - first) * i) / (count - 1);
      const offset = Math.sin(((d - head) / wavelength) * Math.PI * 2) * amplitude;
      return start.add(along.scale(d)).add(across.scale(offset));
    });
  };

  return (
    <Line
      {...props}
      points={points}
      opacity={() => (progress() > 0 && progress() < 1 ? 1 : 0)}
      lineCap="round"
      lineJoin="round"
    />
  );
}
