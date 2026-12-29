import { useEffect, useRef } from 'react'
import { brushLine } from '../brush.js'

const NOSE = [512, 665]
const LENGTH = 2300
const SPREAD = 0.1

const cone = (angle, offset) => {
  const y = NOSE[1] + offset
  const at = (a) => `${NOSE[0] + Math.cos(a) * LENGTH} ${y + Math.sin(a) * LENGTH}`
  return `M${NOSE[0]} ${y - 5}L${at(angle - SPREAD)}L${at(angle + SPREAD)}L${NOSE[0]} ${y + 5}Z`
}

function Fish({ x, y, s = 1, tone = '#B8B0F0' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={tone}>
      <path d="M0 0Q34-30 84-14 104-6 112 0 104 8 84 14 34 28 0 0Z" transform="scale(-1 1) translate(-112 0)" />
      <path d="M8 0-26-22Q-16 0-26 22Z" />
      <circle cx="88" cy="-4" r="4" fill="#17102D" />
    </g>
  )
}

function Weed({ x, h, lean }) {
  return (
    <path
      d={`M${x} 1010q${lean}-${h * 0.35} 0-${h * 0.6}t${lean * 0.4}-${h * 0.4}`}
      stroke="#534AB7"
      strokeWidth="13"
      strokeLinecap="round"
      fill="none"
    />
  )
}

/** The dark, and what two headlights find in it. They follow the mouse, or sweep slowly on their own. */
export default function Headlights() {
  const svg = useRef(null)

  useEffect(() => {
    const el = svg.current
    const paths = el.querySelectorAll('.cone')
    let angle = -0.1
    let mouse = null
    let movedAt = -Infinity
    let frame

    const onMove = (e) => {
      const box = el.getBoundingClientRect()
      mouse = [((e.clientX - box.left) / box.width) * 1920, ((e.clientY - box.top) / box.height) * 1080]
      movedAt = performance.now()
    }
    const draw = (now) => {
      frame = requestAnimationFrame(draw)
      if (!el.dataset.lit) return
      let goal = -0.1 + Math.sin(now / 2600) * 0.3
      if (mouse && now - movedAt < 3000) goal = Math.atan2(mouse[1] - NOSE[1], Math.max(mouse[0] - NOSE[0], 60))
      angle += (Math.min(Math.max(goal, -0.75), 0.6) - angle) * 0.05
      paths.forEach((p, i) => p.setAttribute('d', i % 2 ? cone(angle + 0.085, 17) : cone(angle - 0.085, -17)))
    }

    window.addEventListener('mousemove', onMove)
    frame = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg className="art headlights" viewBox="0 0 1920 1080" ref={svg} aria-hidden="true">
      <defs>
        <radialGradient id="beam" gradientUnits="userSpaceOnUse" cx={NOSE[0]} cy={NOSE[1]} r="1750">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="beam-air" gradientUnits="userSpaceOnUse" cx={NOSE[0]} cy={NOSE[1]} r="1500">
          <stop offset="0" stopColor="#E3DFFA" stopOpacity=".6" />
          <stop offset=".35" stopColor="#B8B0F0" stopOpacity=".22" />
          <stop offset="1" stopColor="#534AB7" stopOpacity="0.05" />
        </radialGradient>
        <mask id="lit" maskUnits="userSpaceOnUse" x="-1000" y="-1000" width="4000" height="3200">
          <path className="cone" fill="url(#beam)" />
          <path className="cone" fill="url(#beam)" />
        </mask>
      </defs>
      <path className="cone" fill="url(#beam-air)" />
      <path className="cone" fill="url(#beam-air)" />
      <g mask="url(#lit)">
        <g className="school">
          <Fish x={1120} y={250} s={1.1} />
          <Fish x={1270} y={320} s={0.8} />
          <Fish x={1330} y={215} s={0.9} />
          <Fish x={1460} y={285} s={1.2} />
          <Fish x={1010} y={345} s={0.7} />
        </g>
        <Fish x={900} y={560} s={1.6} tone="#8E85DA" />
        {/* a jellyfish */}
        <g className="school slow">
          <path d="M1610 560Q1614 452 1700 452T1790 560Q1768 544 1745 560 1722 544 1700 560 1677 544 1655 560 1632 544 1610 560Z" fill="#B8B0F0" />
          <path d="M1640 566q-14 50 4 96M1680 568q12 56-6 120M1720 568q-12 60 6 112M1760 566q14 44-4 90" stroke="#B8B0F0" strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>
        {/* the seabed */}
        <path d="M-1000 1000Q200 960 700 985T1500 975 3000 1000V2200H-1000Z" fill="#40388F" />
        {[[760, 1020, 340], [1180, 1050, 420], [1640, 1025, 300]].map((l) => (
          <path key={l[0]} d={brushLine(...l)} fill="#8E85DA" />
        ))}
        {[[700, 210, 30], [742, 150, -26], [1090, 180, 24], [1690, 240, -30], [1735, 170, 26]].map(([x, h, lean]) => (
          <Weed key={x} x={x} h={h} lean={lean} />
        ))}
        {/* a disco ball the party boat lost */}
        <g transform="translate(1840 960)">
          <circle r="52" fill="#E3DFFA" />
          <path d="M-49-18H49M-52 4H52M-46 26H46M-24-46V46M0-52V52M24-46V46" stroke="#FF2E93" strokeWidth="4" />
        </g>
        {/* a phone that finally went quiet */}
        <g transform="translate(1330 925) rotate(-12)">
          <rect x="-62" y="-112" width="124" height="224" rx="22" fill="#E3DFFA" />
          <rect x="-50" y="-98" width="100" height="196" rx="12" fill="#17102D" />
          <path d="M-27 12V2M-9 12V-10M9 12V-24M27 12V-38" stroke="#534AB7" strokeWidth="9" strokeLinecap="round" />
          <path d="M-32-44 34 20" stroke="#E3DFFA" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
