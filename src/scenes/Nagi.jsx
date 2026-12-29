import { MARK } from '../mark.js'

/** The brand mark, split so it can be painted on in stroke order. Colours and shape stay untouched. */
export default function Nagi() {
  return (
    <div className="nagi-place">
    <svg className="nagi" viewBox={MARK.viewBox} role="img" aria-label="NAGI submarine">
      <defs>
        <clipPath id="hull-area">
          <path d="M0 180 240 204 340 208 465 217 490 219H800V600H0Z" />
        </clipPath>
        <clipPath id="tower-area">
          <path d="M0 0H800V221H490L465 219 340 210 240 206 0 182Z" />
        </clipPath>
        <mask id="hull-paint" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600">
          <path
            className="stroke stroke-hull"
            pathLength="1"
            strokeWidth="165"
            d="M165 285C250 258 340 252 430 258 600 270 728 330 730 405 728 485 590 545 410 546 250 546 120 510 62 455 30 420 24 385 80 335"
          />
        </mask>
        <mask id="tower-paint" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600">
          <path className="stroke stroke-tower" pathLength="1" strokeWidth="110" d="M290 235C290 135 345 128 400 132 465 134 474 170 478 235" />
          <path className="stroke stroke-periscope" pathLength="1" strokeWidth="80" d="M380 120C380 40 385 25 480 20" />
        </mask>
      </defs>
      <g mask="url(#hull-paint)">
        <path d={MARK.body} clipPath="url(#hull-area)" className="ink" />
      </g>
      <g mask="url(#tower-paint)">
        <path d={MARK.body} clipPath="url(#tower-area)" className="ink" />
      </g>
      {MARK.ports.map((p, i) => (
        <path key={i} d={p.d} className={`port port-${i}`} />
      ))}
      <circle className="ping" cx={MARK.ports[0].cx} cy={MARK.ports[0].cy} r="35" />
    </svg>
    </div>
  )
}
