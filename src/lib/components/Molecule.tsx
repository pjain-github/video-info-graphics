import {Circle, Node, NodeProps} from '@motion-canvas/2d';

export interface MoleculeProps extends NodeProps {
  color?: string;
  shade?: string;
}

/** Two bonded atoms, like the N₂ and O₂ that make up most of our air. */
export function Molecule({color = '#d9f1ff', shade = '#9cc9f5', ...props}: MoleculeProps) {
  return (
    <Node {...props}>
      <Circle size={190} fill={color} opacity={0.14} />
      {[-30, 30].map(x => (
        <Node x={x}>
          <Circle size={92} fill={shade} />
          <Circle x={-6} y={-7} size={74} fill={color} />
          <Circle x={-18} y={-20} size={20} fill="#ffffff" />
        </Node>
      ))}
    </Node>
  );
}
