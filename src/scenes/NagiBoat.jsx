import { brushLine } from '../brush.js'
import { MARK } from '../mark.js'

const EDGE = { stroke: '#6A60C8', strokeWidth: 3 }
export const PORTS = [640, 770, 900]

/** Who sits behind each porthole: the hair is the only difference, so they match the passengers. */
const HAIR = [
  'M-13 8V-6Q-12-20 0-20T13-6V8H8V-6H-8V8Z',
  'M-12-4Q-12-19 0-19T12-6Q24-4 20 14 14 8 11-2Z',
  'M-11-6Q-11-18 1-18T12-7L8-10H-7Z',
]

function Guest({ i }) {
  return (
    <g clipPath="url(#porthole-glass)">
      <circle r="28" fill="#E3DFFA" />
      <ellipse cy="29" rx="20" ry="18" fill="#534AB7" />
      <circle cy="-5" r="11" fill="#8E85DA" />
      <path d={HAIR[i]} fill="#17102D" />
    </g>
  )
}

/** The shared paint. Render once, in a scene that is never `display: none`. */
export function BoatPaint() {
  return (
    <defs>
      <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#33297A" />
        <stop offset="1" stopColor="#17102D" />
      </linearGradient>
      <linearGradient id="surface-beam" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#E3DFFA" stopOpacity=".6" />
        <stop offset="1" stopColor="#E3DFFA" stopOpacity="0" />
      </linearGradient>
      <clipPath id="porthole-glass">
        <circle r="27" />
      </clipPath>
    </defs>
  )
}

export function Beams() {
  return (
    <g fill="url(#surface-beam)">
      <path d="M392 742V778L-500 850V610Z" />
      <path d="M372 786V826L-500 990V740Z" />
    </g>
  )
}

/**
 * Nagi as a real boat, after the side view in the brand guidelines: dark hull, one violet stripe,
 * three portholes with the first one lit. The door behind the tower is where people step in.
 */
export default function NagiBoat() {
  return (
    <>
      <path d="M978 590V506H1012" stroke="#6A60C8" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M1550 790 1612 746V850Z" fill="#231945" {...EDGE} />
      <path d="M1050 706V584H1184Q1214 584 1214 614V706Z" fill="url(#hull)" {...EDGE} />
      <rect x="1110" y="594" width="72" height="110" rx="9" fill="#33297A" {...EDGE} />
      <circle cx="1146" cy="622" r="12" fill="#B8B0F0" />
      <path d="M1122 654V670" stroke="#B8B0F0" strokeWidth="5" strokeLinecap="round" />
      <rect className="door-light" x="1112" y="596" width="68" height="108" rx="8" fill="#E3DFFA" />
      <path d="M850 706V668Q856 582 948 580H1056Q1086 580 1086 610V706Z" fill="url(#hull)" {...EDGE} />
      <rect x="360" y="702" width="1200" height="186" rx="93" fill="url(#hull)" {...EDGE} />
      <text x="912" y="670" textAnchor="middle" fontSize="56" fontFamily="var(--japanese)" fill="#B8B0F0">
        凪
      </text>
      <g transform="translate(968 612) scale(.1)" fill="#B8B0F0" fillRule="evenodd">
        <path d={MARK.body} />
        {MARK.ports.map((p) => (
          <path key={p.cx} d={p.d} />
        ))}
      </g>
      {PORTS.map((x, i) => (
        <g key={x} transform={`translate(${x} 774)`}>
          <circle r="30" fill="#40388F" stroke="#B8B0F0" strokeWidth="7" />
          {i === 0 && <circle className="lit" r="28" fill="#E3DFFA" />}
          <g className={`guest guest-${i}`}>
            <Guest i={i} />
          </g>
        </g>
      ))}
      <text x="1130" y="799" fontSize="74" letterSpacing="24" fontFamily="var(--display)" fill="#E3DFFA">
        NAGI
      </text>
      <path d={brushLine(410, 832, 1130)} fill="#534AB7" />
      {/* the two big headlights */}
      <path d="M392 742H436V778H392ZM372 786H424V826H372Z" fill="#231945" {...EDGE} />
      <ellipse cx="392" cy="760" rx="11" ry="19" fill="#B8B0F0" />
      <ellipse cx="372" cy="806" rx="12" ry="21" fill="#B8B0F0" />
    </>
  )
}
