const DARK = '#17102D'
const FACE = '#CFC8F5'

/** Feet at 0, about 100 tall, walking to the left. The legs swing from the hip. */
function Walker({ scale, legs, shoes, children }) {
  return (
    <g className="passenger">
      <g transform={`translate(0 702) scale(${scale})`}>
        {[0, 1].map((i) => (
          <g key={i} className={`leg leg-${i}`}>
            <path d="M0-42V-3" stroke={legs} strokeWidth="9" strokeLinecap="round" />
            <path d="M4-3H-9" stroke={shoes} strokeWidth="7" strokeLinecap="round" />
          </g>
        ))}
        {children}
      </g>
    </g>
  )
}

/** Three people from the city: one for each porthole. */
export default function Passengers() {
  return (
    <>
      <Walker scale={1.03} legs="#534AB7" shoes={DARK}>
        <path d="M-10-80Q0-86 11-80L17-32H-15Z" fill="#E3DFFA" />
        <path d="M4-76 14-48" stroke="#B8B0F0" strokeWidth="4" />
        <rect x="6" y="-50" width="20" height="22" rx="3" fill="#B8B0F0" />
        <circle cx="-1" cy="-92" r="10" fill={FACE} />
        <path d="M-9-96Q-6-106 4-105T14-92V-76H4V-90Q-2-96-9-96Z" fill={DARK} />
      </Walker>
      <Walker scale={0.9} legs={FACE} shoes={DARK}>
        <path d="M-10-54H10L17-28H-16Z" fill="#231945" />
        <path d="M-9-81Q0-86 10-81L11-52H-11Z" fill="#E3DFFA" />
        <path d="M-10-80 0-68 10-80Z" fill="#534AB7" />
        <rect x="8" y="-82" width="17" height="30" rx="7" fill="#40388F" />
        <circle cx="-1" cy="-94" r="11" fill={FACE} />
        <path d="M-10-97Q-7-109 4-108T14-96Q26-94 23-76 15-82 9-91-2-98-10-97Z" fill={DARK} />
      </Walker>
      <Walker scale={1.06} legs="#231945" shoes={DARK}>
        <path d="M-11-82Q0-87 13-82L14-36H-13Z" fill="#231945" />
        <path d="M-10-82-2-83-7-60Z" fill="#E3DFFA" />
        <path d="M5-76 9-42" stroke="#33297A" strokeWidth="9" strokeLinecap="round" />
        <rect x="-4" y="-38" width="28" height="19" rx="3" fill="#B8B0F0" />
        <circle cx="-1" cy="-94" r="10" fill={FACE} />
        <path d="M-10-98Q-6-107 3-106T11-90L7-95Q0-99-10-98Z" fill={DARK} />
      </Walker>
    </>
  )
}
