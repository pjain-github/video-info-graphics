import {Camera, Node} from '@motion-canvas/2d';

/**
 * Works around a Motion Canvas 3.17 bug: everything inside a <Camera> that has
 * a glow, opacity below 1 or a filter gets clipped to part of the frame.
 *
 * The camera's inner scene has no parent, so it computes its on-screen position
 * without the view or the camera, and the cache used by those effects is cut to
 * the wrong rectangle. This scene reports the true position.
 *
 * Usage: <Camera ref={camera} scene={createCameraScene(() => camera())}>
 */
export function createCameraScene(camera: () => Camera): Node {
  const scene = new Node({});
  // Assigned on the instance because Node installs this method per instance.
  scene.localToWorld = () => {
    const rig = camera();
    const parent = rig.parent()?.localToWorld() ?? new DOMMatrix();
    return parent.multiply(rig.localToParent().inverse()).multiply(scene.localToParent());
  };
  return scene;
}
