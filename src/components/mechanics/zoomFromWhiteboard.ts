import {Camera, Layout} from '@motion-canvas/2d';
import {ThreadGenerator, all, easeInOutCubic} from '@motion-canvas/core';

import {zoomLerp} from './primitives';

/**
 * Pushes the camera into a screen or whiteboard until it fills the frame.
 *
 * To hand over from a character scene to a mechanics view without a cut:
 *  1. Put the room inside a <Camera>, and give the board a 16:9 size.
 *  2. Inside the board, add the mechanics view scaled to fit
 *     (scale = board width / 1920) and fade it in as this runs.
 *  3. When it finishes, that view is on screen at full size.
 *
 * `target` must be inside the camera and not rotated.
 */
export function* zoomFromWhiteboard(
  camera: Camera,
  target: Layout,
  duration = 1.6,
): ThreadGenerator {
  const scale = target.absoluteScale();
  const view = target.view().size();
  const size = target.size();
  const parent = camera.scene().absoluteScale();
  const width = (size.x * scale.x) / parent.x;
  const height = (size.y * scale.y) / parent.y;
  // The larger ratio guarantees that the target covers the whole frame.
  const zoom = Math.max(view.x / width, view.y / height);

  yield* all(
    camera.centerOn(target, duration, easeInOutCubic),
    camera.zoom(zoom, duration, easeInOutCubic, zoomLerp),
  );
}
