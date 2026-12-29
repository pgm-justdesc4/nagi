// The three boats Nagi can't stand. Loud on purpose: nothing here comes from the brand palette.
const PINK = '#FF2E93'
const YELLOW = '#FFE100'
const CYAN = '#00D9FF'
const ORANGE = '#FF4D00'
const BLACK = '#0B0B12'
const BULBS = [PINK, YELLOW, CYAN, ORANGE, '#FFFFFF']

function Dancer({ x, y, colour, i }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="dance" style={{ animationDelay: `${-i * 0.17}s` }}>
        <path d="M-9 0V-34L-24-62M9 0V-34L24-60" stroke={colour} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="-13" y="-40" width="26" height="44" rx="9" fill={colour} />
        <circle cy="-54" r="12" fill={BLACK} />
      </g>
    </g>
  )
}

function Bulbs({ from, to, y, count }) {
  return Array.from({ length: count }, (_, i) => (
    <circle
      key={i}
      className="bulb"
      style={{ animationDelay: `${-(i % 5) * 0.4}s` }}
      cx={from + ((to - from) * i) / (count - 1)}
      cy={y + Math.sin((i / (count - 1)) * Math.PI * 4) ** 2 * 16}
      r="8"
      fill={BULBS[i % 5]}
    />
  ))
}

export function PartyBoat() {
  return (
    <g transform="translate(90 850)">
      <g className="rock">
        <g className="beams" opacity=".5">
          <path d="M430-360-60-900 160-980Z" fill={PINK} />
          <path d="M430-360 420-1000 620-980Z" fill={YELLOW} />
          <path d="M430-360 900-900 1040-760Z" fill={CYAN} />
        </g>
        {/* decks */}
        <rect x="170" y="-228" width="500" height="112" fill={CYAN} />
        <rect x="80" y="-118" width="690" height="120" fill="#FFFFFF" />
        <rect x="150" y="-244" width="545" height="20" fill={YELLOW} />
        <rect x="60" y="-134" width="730" height="20" fill={ORANGE} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} className="bulb" style={{ animationDelay: `${-i * 0.5}s` }} x={110 + i * 108} y="-92" width="78" height="60" rx="8" fill={BULBS[i % 4]} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={235 + i * 122} cy="-170" r="34" fill={BLACK} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} className="thump" cx={235 + i * 122} cy="-170" r="20" fill={BULBS[i]} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <Dancer key={i} i={i} x={205 + i * 72} y={-246} colour={BULBS[(i * 2) % 5]} />
        ))}
        {/* mast and disco ball */}
        <path d="M430-244V-350" stroke={BLACK} strokeWidth="9" />
        <circle cx="430" cy="-372" r="38" fill="#FFFFFF" />
        <path d="M394-384H466M392-368H468M397-352H463M412-406V-338M430-410V-334M448-406V-338" stroke={PINK} strokeWidth="4" />
        <path d="M60-134Q250-330 430-345 610-330 790-134" stroke={BLACK} strokeWidth="3" fill="none" />
        <Bulbs from={80} to={770} y={-128} count={19} />
        {/* hull */}
        <path d="M0 0H880L800 128Q796 136 784 136H96Q82 136 76 126Z" fill={PINK} />
        <path d="M14 22H866L852 46H30Z" fill={YELLOW} />
      </g>
    </g>
  )
}

export function Yacht() {
  return (
    <g transform="translate(930 905)">
      <g className="rock slow">
        <path d="M250-210H560Q600-210 622-190L660-150H210Z" fill="#FFFFFF" />
        <path d="M290-194H548Q572-194 590-178L606-164H262Z" fill={BLACK} />
        <path d="M130-150H700Q752-148 790-108L830-66H70Z" fill="#FFFFFF" />
        <path d="M190-130H690Q724-128 748-106L764-90H150Z" fill={BLACK} />
        <path d="M330-210V-262H470L500-210M400-262V-330M372-316H428" stroke="#FFFFFF" strokeWidth="12" fill="none" />
        <path d="M-20-66H960Q930 40 800 84H70Q18 66-20-66Z" fill="#FFFFFF" />
        <path d="M-12-40H952L944-22H-6Z" fill="#D9A400" />
        {[[120, -170, 1], [520, -300, 1.5], [760, -170, 1.1], [900, -96, 1.6], [300, -270, 0.9]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path className="sparkle" style={{ animationDelay: `${-i * 0.6}s` }} d="M0-44Q5-5 44 0 5 5 0 44-5 5-44 0-5-5 0-44Z" fill={YELLOW} />
          </g>
        ))}
      </g>
    </g>
  )
}

export function Speedboat({ y, scale, hull }) {
  return (
    <g transform={`translate(0 ${y}) scale(${scale})`}>
      <g className="skip">
        <g className="wake">
          <path d="M-330-20-90-70-40 6-130 30-420 24-250 4Z" fill="#FFFFFF" />
          <path d="M-260-96-60-50-20-10-190-14Z" fill={CYAN} />
          <path d="M-380-60-300-52-310-36Z M-210-130-160-104-178-94Z M-450-10-390-8-396 8Z" fill="#FFFFFF" />
        </g>
        <path d="M-40-62H190L300-104 470-88Q420-10 300 34H0Q-34 20-40-62Z" fill={hull} />
        <path d="M-38-40H440L426-20H-34Z" fill="#FFFFFF" />
        <path d="M150-62 214-126H236L228-62Z" fill={BLACK} />
        <path d="M-62-86H-14V-4H-52Z" fill={BLACK} />
        <rect x="76" y="-108" width="44" height="54" rx="12" fill={PINK} />
        <circle cx="100" cy="-128" r="22" fill="#F2B48C" />
        <path d="M92-138H126V-126H92Z" fill={BLACK} />
        <path d="M112-94 158-92" stroke={PINK} strokeWidth="13" strokeLinecap="round" />
      </g>
    </g>
  )
}
