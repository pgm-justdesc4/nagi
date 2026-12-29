import { enso } from '../brush.js'

function Warship({ x, y, scale, tone, number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 90Q20 20 170 12H1090Q1230 24 1330 84L1400 40H1424V146H1400L1330 104Q1230 172 1090 176H170Q20 168 0 90Z" fill={tone} />
      <path d="M440 14 462-104H640L668 14Z" fill={tone} />
      <path d="M500-104V-176H514V-104M540-104V-214H550V-104M584-104V-150H602V-104" fill={tone} />
      <path d="M430-62H380V-48H432M676-62H712V-48H674" fill={tone} />
      <path d="M1424 30 1446 62 1424 92 1446 124 1424 156" stroke={tone} strokeWidth="12" fill="none" />
      <path d="M30 118Q600 140 1310 112" stroke="#17102D" strokeWidth="3" opacity=".5" fill="none" />
      <path d="M220 60V104M260 60V104M300 60V104M820 60H1060" stroke="#17102D" strokeWidth="5" opacity=".45" />
      <text x="565" y="-30" textAnchor="middle" fontSize="54" fill="#17102D" opacity=".55" className="stencil">
        {number}
      </text>
    </g>
  )
}

/** The family: three grey hulls, all heading the same way. Nagi faces the other. */
export function Military() {
  return (
    <svg className="art military" viewBox="0 0 1920 1080" aria-hidden="true">
      <g className="march">
        <Warship x={290} y={130} scale={0.5} tone="#3A3B45" number="711" />
        <Warship x={700} y={330} scale={0.74} tone="#474853" number="712" />
        <Warship x={-60} y={520} scale={1} tone="#585964" number="713" />
      </g>
    </svg>
  )
}

/** Rings that travel towards Nagi. He is not sending anything: he listens. */
export function Listening() {
  return (
    <svg className="art listening" viewBox="0 0 1920 1080" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <path key={i} className="hear" style={{ animationDelay: `${-i * 2}s` }} d={enso(1330, 510, 440, 13)} />
      ))}
    </svg>
  )
}
