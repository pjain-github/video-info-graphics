import {Node} from '@motion-canvas/2d';
import {easeInBack, easeOutBack, ThreadGenerator, all} from '@motion-canvas/core';

/** Bouncy entrance. The node should start with `scale={0}`. */
export function* popIn(node: Node, duration = 0.5): ThreadGenerator {
  yield* node.scale(1, duration, easeOutBack);
}

/** Shrinks away with a small wind-up. */
export function* popOut(node: Node, duration = 0.4): ThreadGenerator {
  yield* all(
    node.scale(0, duration, easeInBack),
    node.opacity(0, duration),
  );
}

/** Gentle endless bobbing. Run in the background with `yield float(node)`. */
export function* float(node: Node, distance = 16, period = 2): ThreadGenerator {
  const startY = node.y();
  while (true) {
    yield* node.y(startY - distance, period / 2);
    yield* node.y(startY, period / 2);
  }
}
