import {Node, NodeProps, Path} from '@motion-canvas/2d';

import {mech} from '../../theme/mechanicsTheme';
import {MAZE_BLUE} from './Maze';
import {makeMaze} from './mazeGen';
import {seeded} from './random';

export const WALL_X = 840;
export const WALL_Y = 660;

/**
 * Many more mazes around the two in the middle. `spread` pushes a red wave
 * outwards from the centre (0 to 1).
 */
export function MazeWall({spread, ...props}: NodeProps & {spread: () => number}) {
  const designs = Array.from({length: 6}, (_, i) => makeMaze(40 + i).walls);
  const random = seeded(7);
  const tiles: {x: number; y: number; design: number; turns: number}[] = [];
  for (let i = -6; i <= 7; i++) {
    for (let j = -5; j <= 5; j++) {
      if (j === 0 && (i === 0 || i === 1)) continue; // the two hero mazes
      const x = -WALL_X / 2 + i * WALL_X;
      const y = j * WALL_Y;
      // A red tile has a distance-based moment at which it turns.
      const red = random() < 0.28;
      const turns = red ? Math.min(0.97, Math.hypot(x, y) / 5600 + random() * 0.2) : 2;
      tiles.push({x, y, design: Math.floor(random() * designs.length), turns});
    }
  }

  return (
    <Node {...props}>
      {tiles.map(tile => (
        <Path
          position={[tile.x, tile.y]}
          data={designs[tile.design]}
          stroke={() => (spread() > tile.turns ? mech.coral : MAZE_BLUE)}
          lineWidth={11}
          lineCap="round"
        />
      ))}
    </Node>
  );
}
