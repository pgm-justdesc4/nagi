// Strokes that press inwards and stop at an even distance around Nagi and his words.
const CENTRE = [960, 530]
// The depth gauge sits here, so no stroke may cross it.
const clearOfGauge = ({ angle, x, y, length }) => {
  const a = (angle * Math.PI) / 180
  return ![0, 0.2, 0.4, 0.6, 0.8, 1].some((t) => {
    const px = x + Math.cos(a) * length * t
    const py = y + Math.sin(a) * length * t
    return px > 20 && px < 300 && py > 40 && py < 160
  })
}
const STROKES = Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * 360
  const a = (angle * Math.PI) / 180
  return {
    angle,
    x: CENTRE[0] + Math.cos(a) * 730,
    y: CENTRE[1] + Math.sin(a) * 455,
    length: 260 + ((i * 97) % 11) * 46,
    weight: 5 + ((i * 53) % 7) * 1.6,
    tone: ['#534AB7', '#B8B0F0', '#534AB7', '#40388F'][i % 4],
  }
}).filter(clearOfGauge)

export default function Pressure() {
  return (
    <svg className="art pressure" viewBox="0 0 1920 1080" aria-hidden="true">
      {STROKES.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.angle})`}>
          <g className="push">
            <path
              className="strain"
              style={{ animationDelay: `${-(i % 9) * 0.37}s` }}
              fill={s.tone}
              d={`M0 0Q4-${s.weight} ${s.length * 0.3}-${s.weight * 0.8}T${s.length} 0Q${s.length * 0.6} ${s.weight * 0.5} ${s.length * 0.3} ${s.weight * 0.8}T0 0Z`}
            />
          </g>
        </g>
      ))}
    </svg>
  )
}
