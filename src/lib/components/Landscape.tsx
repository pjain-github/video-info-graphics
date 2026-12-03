import {Circle, Node, Path, Rect} from '@motion-canvas/2d';
import {SimpleSignal} from '@motion-canvas/core';

import {Cloud} from './Cloud';

/**
 * How strongly each layer reacts to the camera: far layers move less than near
 * ones, which creates the sense of depth.
 */
const depth = {clouds: 0.35, mountains: 0.5, hills: 0.75, ground: 1, front: 1.5};

export interface Camera {
  zoom: SimpleSignal<number>;
  /** How far the camera has tilted up, in pixels at ground depth. */
  tilt: SimpleSignal<number>;
}

interface LayerProps {
  camera: Camera;
  level: keyof typeof depth;
  children?: any;
}

export function Layer({camera, level, children}: LayerProps) {
  const amount = depth[level];
  return (
    <Node
      scale={() => 1 + (camera.zoom() - 1) * amount}
      y={() => camera.tilt() * amount}
    >
      {children}
    </Node>
  );
}

function Tree({x, y, size = 1, color}: {x: number; y: number; size?: number; color: string}) {
  return (
    <Node x={x} y={y} scale={size}>
      <Rect y={-30} width={22} height={90} radius={8} fill="#5b3b6e" />
      <Circle y={-120} size={[130, 160]} fill={color} />
      <Circle x={-20} y={-140} size={[60, 80]} fill="#ffffff" opacity={0.12} />
    </Node>
  );
}

/** Everything behind the mascot, from the clouds to the hill it stands on. */
export function Countryside({camera, time}: {camera: Camera; time: SimpleSignal<number>}) {
  const clouds: [number, number, number][] = [
    [-700, -250, 0.9],
    [-120, -390, 0.55],
    [380, -180, 0.75],
    [820, -370, 0.6],
  ];

  return (
    <>
      <Layer camera={camera} level="clouds">
        {clouds.map(([x, y, size]) => (
          <Cloud x={() => x + time() * 26 * size} y={y} scale={size} />
        ))}
      </Layer>
      <Layer camera={camera} level="mountains">
        <Path
          data="M -1200 300 L -780 -40 Q -740 -70 -700 -40 L -420 190 L -150 20 Q -110 -5 -70 20 L 250 250 L 560 -60 Q 600 -90 640 -60 L 1200 330 L 1200 700 L -1200 700 Z"
          fill="#6f83d6"
        />
        <Path data="M -780 -40 Q -740 -70 -700 -40 L -640 10 L -690 -2 L -725 22 L -760 -4 L -835 5 Z" fill="#eaf4ff" />
        <Path data="M 560 -60 Q 600 -90 640 -60 L 712 -10 L 660 -20 L 622 6 L 588 -20 L 505 -6 Z" fill="#eaf4ff" />
      </Layer>
      <Layer camera={camera} level="hills">
        <Path
          data="M -1200 250 C -850 80 -600 130 -350 240 C -60 360 190 130 500 140 C 790 150 920 290 1200 220 L 1200 700 L -1200 700 Z"
          fill="#3fae9a"
        />
        <Tree x={-820} y={215} size={0.65} color="#27806f" />
        <Tree x={-720} y={200} size={0.45} color="#2f9180" />
        <Tree x={640} y={205} size={0.6} color="#27806f" />
        <Tree x={750} y={228} size={0.8} color="#2f9180" />
      </Layer>
      <Layer camera={camera} level="ground">
        <Path
          data="M -1200 450 C -800 330 -500 280 -180 300 C 220 325 520 470 1200 340 L 1200 800 L -1200 800 Z"
          fill="#7bd651"
        />
        <Path
          data="M -1200 560 C -700 430 -250 520 150 480 C 600 435 900 520 1200 470 L 1200 800 L -1200 800 Z"
          fill="#5cbd45"
        />
      </Layer>
    </>
  );
}

/** Dark shapes in front of the mascot; they rush past fastest when zooming. */
export function Foreground({camera}: {camera: Camera}) {
  return (
    <Layer camera={camera} level="front">
      <Tree x={-830} y={540} size={2.2} color="#1f6b52" />
      <Tree x={860} y={560} size={2.6} color="#1f6b52" />
      {[-900, -690, -480, 420, 640, 900].map((x, i) => (
        <Circle x={x} y={590 + (i % 2) * 30} size={[320, 200]} fill={i % 2 ? '#2a8a4c' : '#237a48'} />
      ))}
    </Layer>
  );
}
