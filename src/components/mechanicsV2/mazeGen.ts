import {seeded} from './random';

export type Point = [number, number];

export interface MazeData {
  /** All walls as one SVG path, centred on [0, 0]. */
  walls: string;
  start: Point;
  goal: Point;
  /** Route from the entrance to the flag. Empty when the flag is sealed in. */
  solution: Point[];
  /** Routes from the entrance into dead ends. */
  deadEnds: Point[][];
}

/** A maze carved by depth-first search. `sealed` walls the flag in completely. */
export function makeMaze(seed: number, size = 7, cell = 76, sealed = false): MazeData {
  const random = seeded(seed);
  const links: Set<number>[] = Array.from({length: size * size}, () => new Set<number>());
  const around = (i: number) => {
    const x = i % size;
    const y = Math.floor(i / size);
    const list: number[] = [];
    if (x > 0) list.push(i - 1);
    if (x < size - 1) list.push(i + 1);
    if (y > 0) list.push(i - size);
    if (y < size - 1) list.push(i + size);
    return list;
  };

  const startCell = Math.floor(size / 2) * size;
  const goalCell = Math.floor(size / 2) * size + size - 2;
  const visited = new Set([startCell]);
  const stack = [startCell];
  while (stack.length) {
    const here = stack[stack.length - 1];
    const options = around(here).filter(n => !visited.has(n));
    if (!options.length) {
      stack.pop();
      continue;
    }
    const next = options[Math.floor(random() * options.length)];
    links[here].add(next);
    links[next].add(here);
    visited.add(next);
    stack.push(next);
  }

  if (sealed) {
    for (const neighbor of links[goalCell]) links[neighbor].delete(goalCell);
    links[goalCell].clear();
  }

  const half = (size * cell) / 2;
  const centre = (i: number): Point => [(i % size) * cell + cell / 2 - half, Math.floor(i / size) * cell + cell / 2 - half];

  let walls = '';
  const wall = (x1: number, y1: number, x2: number, y2: number) => {
    walls += `M ${x1} ${y1} L ${x2} ${y2} `;
  };
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) * cell - half;
    const y = Math.floor(i / size) * cell - half;
    if (i < size || !links[i].has(i - size)) wall(x, y, x + cell, y);
    if ((i % size === 0 || !links[i].has(i - 1)) && i !== startCell) wall(x, y, x, y + cell);
    if (i % size === size - 1) wall(x + cell, y, x + cell, y + cell);
    if (i >= size * (size - 1)) wall(x, y + cell, x + cell, y + cell);
  }

  // Breadth-first search gives the route from the entrance to every reachable cell.
  const parent = new Map<number, number>([[startCell, -1]]);
  const queue = [startCell];
  for (let head = 0; head < queue.length; head++) {
    for (const next of links[queue[head]]) {
      if (parent.has(next)) continue;
      parent.set(next, queue[head]);
      queue.push(next);
    }
  }
  const entrance: Point = [-half - cell * 0.6, centre(startCell)[1]];
  const routeTo = (target: number) => {
    const cells: number[] = [];
    for (let at = target; at !== -1; at = parent.get(at) ?? -1) cells.unshift(at);
    return [entrance, ...cells.map(centre)];
  };

  const solution = parent.has(goalCell) ? routeTo(goalCell) : [];
  const onSolution = new Set(solution.map(String));
  const deadEnds = queue
    .filter(i => i !== startCell && i !== goalCell && links[i].size === 1)
    .map(routeTo)
    .filter(route => !onSolution.has(String(route[route.length - 1])) && !route.some(p => String(p) === String(centre(goalCell))))
    .sort((a, b) => b.length - a.length)
    .slice(0, 3);

  return {walls, start: entrance, goal: centre(goalCell), solution, deadEnds};
}
