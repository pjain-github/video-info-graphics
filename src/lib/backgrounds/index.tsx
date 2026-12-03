import {Circle, Gradient, Line, Node, Path, Rect} from '@motion-canvas/2d';

import {Cloud} from '../components/Cloud';
import {colors} from '../theme';

/**
 * Every background uses the same floor line, so any character can be dropped
 * onto any of them: place the character at `y={FLOOR}`.
 */
export const FLOOR = 380;

const sky = (top: string, bottom: string) =>
  new Gradient({from: [0, -540], to: [0, 540], stops: [{offset: 0, color: top}, {offset: 1, color: bottom}]});

const Fill = ({fill}: {fill: string | Gradient}) => <Rect width={1920} height={1080} fill={fill} />;

/** Wall plus floor, shared by the indoor rooms. */
function Room({wall, floor, trim}: {wall: string; floor: string; trim: string}) {
  return (
    <>
      <Fill fill={wall} />
      <Rect y={440} width={1920} height={220} fill={floor} />
      <Rect y={328} width={1920} height={16} fill={trim} />
    </>
  );
}

function Window({x, y, width = 360, height = 300, glass = '#a9ddff', frame = '#fdf7ec', night = false}: {night?: boolean; x: number; y: number; width?: number; height?: number; glass?: string; frame?: string}) {
  return (
    <Node x={x} y={y}>
      <Rect width={width + 28} height={height + 28} radius={26} fill={frame} />
      <Rect width={width} height={height} radius={16} fill={glass} clip>
        <Circle x={width * 0.25} y={-height * 0.2} size={70} fill={night ? '#fdf7ec' : colors.yellow} />
        {/* At night a second circle bites the sun into a crescent moon. */}
        <Circle x={width * 0.25 + 24} y={-height * 0.2 - 14} size={62} fill={glass} opacity={night ? 1 : 0} />
        <Cloud x={-width * 0.18} y={height * 0.1} scale={0.42} opacity={night ? 0 : 1} />
        <Circle x={-width * 0.2} y={height * 0.65} size={[width * 0.9, height * 0.7]} fill="#6cc4a4" />
        <Circle x={width * 0.4} y={height * 0.7} size={[width, height * 0.7]} fill="#4fae92" />
      </Rect>
      <Rect width={14} height={height} fill={frame} />
      <Rect width={width} height={14} fill={frame} />
    </Node>
  );
}

function Plant({x, y = FLOOR, size = 1, pot = '#ff8a5c'}: {x: number; y?: number; size?: number; pot?: string}) {
  return (
    <Node x={x} y={y} scale={size}>
      {[-48, -24, 0, 24, 48].map((angle, i) => (
        <Node y={-92} rotation={angle}>
          <Circle y={-86 - (i % 2) * 22} size={[56, 156]} fill={i % 2 ? '#2f9e74' : '#3cbb88'} />
        </Node>
      ))}
      <Path data="M -66 -108 L 66 -108 L 48 0 L -48 0 Z" fill={pot} />
      <Rect y={-108} width={150} height={26} radius={10} fill={pot} />
    </Node>
  );
}

function Tree({x, y, size, color}: {x: number; y: number; size: number; color: string}) {
  return (
    <Node x={x} y={y} scale={size}>
      <Rect y={-80} width={36} height={170} radius={12} fill="#7a4e62" />
      <Circle y={-230} size={[230, 260]} fill={color} />
      <Circle x={-34} y={-265} size={[110, 130]} fill="#ffffff" opacity={0.12} />
    </Node>
  );
}

function Books({x, y, count}: {x: number; y: number; count: number}) {
  const spines = ['#ff6f61', '#ffd23f', '#2ee6c5', '#8c6cff', '#3da9fc'];
  return (
    <Node x={x} y={y}>
      {Array.from({length: count}, (_, i) => (
        <Rect x={i * 30} y={-(52 + (i % 3) * 9) / 2} width={24} height={52 + (i % 3) * 9} radius={5} fill={spines[i % spines.length]} />
      ))}
    </Node>
  );
}

function Park() {
  return (
    <Node>
      <Fill fill={sky('#6ec6ff', '#e3f6ff')} />
      <Circle x={680} y={-320} size={150} fill={colors.yellow} />
      <Cloud x={-560} y={-300} scale={0.85} />
      <Cloud x={140} y={-390} scale={0.55} />
      <Path data="M -960 190 C -640 20 -360 90 -120 190 C 180 300 500 40 960 160 L 960 540 L -960 540 Z" fill="#8fd7b0" />
      <Tree x={-780} y={300} size={1.2} color="#3aa66f" />
      <Tree x={-590} y={290} size={0.8} color="#52bd7f" />
      <Tree x={720} y={300} size={1.35} color="#3aa66f" />
      <Path data="M -960 300 C -500 240 300 290 960 250 L 960 540 L -960 540 Z" fill="#7bd651" />
      <Path data="M -260 540 C -130 430 -190 350 -40 285 L 60 285 C -10 360 180 440 330 540 Z" fill="#f4dca4" />
    </Node>
  );
}

function City() {
  const towers: [number, number, number, string][] = [
    [-820, 230, 480, '#5a5fb8'], [-580, 200, 620, '#7176c9'], [-350, 240, 380, '#4d52a8'],
    [-60, 200, 540, '#7f84d4'], [210, 260, 450, '#5a5fb8'], [500, 210, 660, '#7176c9'], [770, 270, 420, '#4d52a8'],
  ];
  return (
    <Node>
      <Fill fill={sky('#ff9e7d', '#ffe0a8')} />
      <Circle x={-180} y={-250} size={190} fill="#fff1b8" />
      {towers.map(([x, width, height, color]) => (
        <Node x={x} y={300 - height / 2}>
          <Rect width={width} height={height} radius={[18, 18, 0, 0]} fill={color} />
          {Array.from({length: Math.floor((height - 60) / 70) * 3}, (_, i) => (
            <Rect x={((i % 3) - 1) * (width / 3.6)} y={-height / 2 + 55 + Math.floor(i / 3) * 70} width={34} height={40} radius={7} fill="#ffe9a6" opacity={i % 4 === 0 ? 0.35 : 0.9} />
          ))}
        </Node>
      ))}
      <Rect y={420} width={1920} height={250} fill="#b9b3cf" />
      <Rect y={304} width={1920} height={22} fill="#d9d4e8" />
      {[-640, -200, 240, 680].map(x => <Rect x={x} y={500} width={220} height={16} radius={8} fill="#ffffff" opacity={0.6} />)}
    </Node>
  );
}

function Office() {
  return (
    <Node>
      <Room wall="#dfe7ff" floor="#8d86c4" trim="#c3cbf0" />
      <Window x={-560} y={-160} width={420} />
      <Window x={0} y={-160} width={420} />
      <Node x={600} y={-150}>
        <Rect width={440} height={300} radius={24} fill="#ffffff" />
        {[90, 150, 120, 200].map((h, i) => <Rect x={-135 + i * 90} y={100 - h / 2} width={54} height={h} radius={10} fill={[colors.teal, colors.blue, colors.purple, colors.pink][i]} />)}
      </Node>
      <Node x={-700} y={FLOOR}>
        <Rect y={-150} width={420} height={28} radius={10} fill="#c98a5e" />
        {[-185, 185].map(x => <Rect x={x} y={-70} width={24} height={140} fill="#a86f4a" />)}
        <Rect x={-40} y={-232} width={180} height={116} radius={14} fill="#2b2760" />
        <Rect x={-40} y={-232} width={156} height={92} radius={8} fill="#7fd4ff" />
        <Rect x={-40} y={-168} width={26} height={30} fill="#2b2760" />
        <Rect x={110} y={-182} width={34} height={40} radius={8} fill="#ff6f61" />
      </Node>
      <Plant x={780} />
    </Node>
  );
}

function Cafe() {
  return (
    <Node>
      <Room wall="#ffd9b8" floor="#b97b63" trim="#eab795" />
      <Window x={-520} y={-130} width={520} height={360} glass="#bfe8ff" frame="#7a4e62" />
      {Array.from({length: 9}, (_, i) => (
        <Circle x={-960 + i * 240} y={-540} size={[250, 150]} fill={i % 2 ? '#fdf7ec' : '#ff6f61'} />
      ))}
      {[120, 420, 720].map(x => (
        <Node x={x}>
          <Line points={[[0, -540], [0, -300]]} stroke="#7a4e62" lineWidth={6} />
          <Circle y={-270} size={170} fill={colors.yellow} opacity={0.18} />
          <Path y={-300} data="M -62 40 Q -56 -14 0 -14 Q 56 -14 62 40 Z" fill="#7a4e62" />
          <Circle y={-254} size={34} fill="#fff1b8" />
        </Node>
      ))}
      <Node x={640}>
        <Rect y={20} width={520} height={20} radius={8} fill="#7a4e62" />
        {[-180, -60, 60, 180].map((x, i) => <Rect x={x} y={-18} width={56} height={56} radius={[6, 6, 20, 20]} fill={['#fdf7ec', '#2ee6c5', '#ffd23f', '#8c6cff'][i]} />)}
        <Rect y={255} width={540} height={250} radius={[22, 22, 0, 0]} fill="#8e5a4a" />
        <Rect y={128} width={580} height={34} radius={14} fill="#eac09a" />
      </Node>
    </Node>
  );
}

function School() {
  return (
    <Node>
      <Fill fill={sky('#8fd3ff', '#eafaff')} />
      <Cloud x={-640} y={-340} scale={0.6} />
      <Cloud x={620} y={-300} scale={0.75} />
      <Node y={0}>
        <Rect y={60} width={1180} height={480} radius={20} fill="#ff9166" />
        <Path data="M -300 -180 L 0 -390 L 300 -180 Z" fill="#e5694f" />
        <Rect y={-100} width={520} height={170} fill="#ffa97f" />
        <Circle y={-250} size={100} fill="#fdf7ec" stroke="#7a4e62" lineWidth={9} />
        <Line points={[[0, -285], [0, -250], [24, -238]]} stroke="#241a3d" lineWidth={8} lineCap="round" />
        {[-460, -280, 280, 460].flatMap(x => [-60, 110].map(y => <Rect x={x} y={y} width={112} height={116} radius={14} fill="#a9ddff" stroke="#fdf7ec" lineWidth={10} />))}
        <Rect y={175} width={190} height={250} radius={[95, 95, 0, 0]} fill="#7a4e62" />
      </Node>
      <Rect y={425} width={1920} height={260} fill="#c9c2dd" />
      <Tree x={-790} y={320} size={1.15} color="#52bd7f" />
      <Tree x={800} y={320} size={1.15} color="#3aa66f" />
    </Node>
  );
}

function Bedroom() {
  return (
    <Node>
      <Room wall="#4d3f86" floor="#c68b78" trim="#6a5aa8" />
      <Window x={-560} y={-170} width={330} height={290} glass="#1d1c52" frame="#c9a7ff" night />
      {[[-200, -420], [-60, -330], [170, -440], [330, -350]].map(([x, y]) => <Circle x={x} y={y} size={14} fill={colors.yellow} />)}
      <Node x={560} y={-140}>
        {[-90, 70].map(y => (
          <Node>
            <Rect y={y} width={460} height={20} radius={8} fill="#c9a7ff" />
            <Books x={-200} y={y - 10} count={9} />
          </Node>
        ))}
        <Circle x={160} y={-135} size={70} fill="#ff7eb6" />
      </Node>
      <Node x={-680} y={FLOOR}>
        <Rect y={-175} width={36} height={190} radius={14} x={-215} fill="#7a4e9a" />
        <Rect y={-82} width={460} height={92} radius={26} fill="#ff7eb6" />
        <Rect x={-135} y={-150} width={140} height={62} radius={30} fill="#fdf7ec" />
        <Rect y={-30} width={460} height={26} radius={8} fill="#7a4e9a" />
      </Node>
      <Circle y={FLOOR + 40} size={[820, 120]} fill="#8c6cff" opacity={0.65} />
      <Plant x={760} size={0.85} pot="#2ee6c5" />
    </Node>
  );
}

function Lounge() {
  return (
    <Node>
      <Room wall="#bfeee4" floor="#d9a678" trim="#9ddccd" />
      <Window x={0} y={-190} width={640} height={270} />
      {[-700, 700].map((x, i) => (
        <Node x={x} y={-190}>
          <Rect width={250} height={300} radius={22} fill="#fdf7ec" />
          <Circle y={-40} size={120} fill={i ? colors.pink : colors.orange} />
          <Path data="M -90 100 L -20 10 L 30 70 L 60 40 L 95 100 Z" fill={i ? colors.purple : colors.blue} />
        </Node>
      ))}
      <Node y={FLOOR}>
        <Rect y={-210} width={900} height={230} radius={60} fill="#4f7fd0" />
        <Rect y={-100} width={1040} height={130} radius={46} fill="#5f92e6" />
        {[-500, 500].map(x => <Rect x={x} y={-160} width={110} height={190} radius={52} fill="#3f6db8" />)}
        {[-430, 430].map(x => <Rect x={x} y={-25} width={34} height={50} radius={8} fill="#7a4e62" />)}
      </Node>
      <Plant x={-760} />
      <Plant x={780} size={0.8} pot="#8c6cff" />
    </Node>
  );
}

/** Table and chairs are separate so people can sit between them. */
function MeetingRoom() {
  return (
    <Node>
      <Room wall="#2f3170" floor="#4a3f78" trim="#454895" />
      <Window x={730} y={-190} width={280} height={300} glass="#ffb894" frame="#5a5db0" />
      {[-320, 0, 320, 640].map(x => (
        <Node x={x}>
          <Line points={[[0, -540], [0, -452]]} stroke="#7075c9" lineWidth={6} />
          <Circle y={-420} size={150} fill={colors.yellow} opacity={0.1} />
          <Path y={-452} data="M -58 34 Q -52 -12 0 -12 Q 52 -12 58 34 Z" fill="#7075c9" />
        </Node>
      ))}
    </Node>
  );
}

function Studio({tone = '#2a2470'}: {tone?: string}) {
  return (
    <Node>
      <Fill fill={sky('#171442', tone)} />
      {[[-690, -250, 330, colors.purple], [650, -330, 240, colors.teal], [760, 120, 150, colors.pink], [-800, 190, 130, colors.yellow]].map(([x, y, size, color]) => (
        <Circle x={x as number} y={y as number} size={size as number} fill={color as string} opacity={0.13} />
      ))}
      <Circle y={FLOOR + 10} size={[1700, 220]} fill="#ffffff" opacity={0.08} />
    </Node>
  );
}

export const backgrounds = {
  park: Park,
  city: City,
  office: Office,
  cafe: Cafe,
  school: School,
  bedroom: Bedroom,
  lounge: Lounge,
  meetingRoom: MeetingRoom,
  studio: Studio,
};

export type BackgroundName = keyof typeof backgrounds;
