import { brushLine } from '../brush.js'

// Tokyo Harbour at dusk, in the brand palette only.
const WATER = 745

// x, width, height: hand-set so the towers cluster like Minato, with gaps for the landmarks.
const BUILDINGS = [
  [-10, 70, 120], [55, 48, 190], [100, 72, 150], [168, 40, 250], [205, 64, 180], [266, 50, 130],
  [312, 60, 90], [368, 46, 70], [560, 52, 95], [606, 58, 170], [660, 44, 280], [700, 70, 215],
  [768, 40, 160], [804, 62, 330], [862, 50, 240], [908, 76, 185], [980, 44, 265], [1020, 66, 140],
  [1082, 52, 100], [1130, 40, 60], [1770, 56, 80], [1822, 48, 150], [1866, 70, 110],
]

const WINDOWS = BUILDINGS.flatMap(([x, w, h], b) =>
  Array.from({ length: Math.floor(h / 34) }, (_, i) => ({
    x: x + 9 + ((b * 7 + i * 13) % Math.max(w - 24, 1)),
    y: WATER - h + 16 + i * 32,
  })),
)

const LINES = [
  [120, 800, 420], [760, 822, 300], [1240, 806, 520], [380, 868, 560], [1080, 890, 380],
  [1560, 880, 300], [60, 940, 380], [700, 960, 620], [1440, 975, 420], [260, 1030, 480], [1100, 1040, 520],
]

export default function City() {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#231945" />
          <stop offset=".62" stopColor="#534AB7" />
          <stop offset="1" stopColor="#8E85DA" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#534AB7" />
          <stop offset=".55" stopColor="#231945" />
          <stop offset="1" stopColor="#17102D" />
        </linearGradient>
      </defs>
      <rect width="1920" height={WATER} fill="url(#sky)" />

      <g fill="#231945">
        {BUILDINGS.map(([x, w, h]) => (
          <rect key={x} x={x} y={WATER - h} width={w} height={h} />
        ))}
        {/* Tokyo Tower */}
        <path transform="translate(97 149) scale(.8)" d="M482 330h4l5 90h9l2 14h-7l12 120h12l3 16h-11q14 100 54 175h-34q-22-62-47-62t-47 62h-34q40-75 54-175h-11l3-16h12l12-120h-7l2-14h9z" />
      </g>
      <path transform="translate(97 149) scale(.8)" d="M476 470l16 40M492 470l-16 40M472 520l24 34M496 520l-24 34M466 580l36 50M502 580l-36 50" stroke="#534AB7" strokeWidth="3" />

      {/* Rainbow Bridge */}
      <g stroke="#231945" fill="none">
        <path d="M1090 700H1920" strokeWidth="11" />
        <path d="M1090 716H1920" strokeWidth="5" />
        <path d="M1300 745V560M1334 745V560M1300 580H1334M1300 640H1334M1620 745V560M1654 745V560M1620 580H1654M1620 640H1654" strokeWidth="10" />
        <path d="M1090 698Q1240 670 1317 562 1477 780 1637 562 1714 670 1920 698" strokeWidth="5" />
        <path d="M1360 612V700M1400 652V700M1440 668V700M1477 671V700M1514 668V700M1554 652V700M1594 612V700M1270 622V700M1225 662V700M1684 622V700M1729 662V700" strokeWidth="2.5" />
      </g>

      <g fill="#B8B0F0" opacity=".55">
        {WINDOWS.map((w, i) => (
          <rect key={i} x={w.x} y={w.y} width="7" height="9" />
        ))}
      </g>

      <rect y={WATER} width="1920" height={1080 - WATER} fill="url(#water)" />
      <g fill="#B8B0F0" className="water-lines">
        {LINES.map((l) => (
          <path key={l.join()} d={brushLine(...l)} opacity={0.75 - (l[1] - WATER) / 520} />
        ))}
      </g>
    </>
  )
}
