import { brushLine, enso } from '../brush.js'

const [X, Y, R] = [1330, 500, 370]

/** Inside Nagi: one round window, the sea behind it, and someone finally looking at nothing. */
export default function Porthole() {
  return (
    <svg className="art porthole" viewBox="0 0 1920 1080" aria-hidden="true">
      <defs>
        <clipPath id="window">
          <circle cx={X} cy={Y} r={R} />
        </clipPath>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E85DA" />
          <stop offset=".35" stopColor="#534AB7" />
          <stop offset="1" stopColor="#231945" />
        </linearGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3DFFA" stopOpacity=".5" />
          <stop offset="1" stopColor="#E3DFFA" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#window)">
        <rect x={X - R} y={Y - R} width={R * 2} height={R * 2} fill="url(#sea)" />
        <g className="rays" fill="url(#ray)">
          <path d="M1130 100H1200L1130 800H970Z" />
          <path d="M1290 100H1390L1400 860H1230Z" />
          <path d="M1480 100H1530L1680 780H1560Z" />
        </g>
        <g fill="#E3DFFA" opacity=".7">
          <path d={brushLine(1120, 190, 300)} />
          <path d={brushLine(1330, 222, 330)} />
        </g>
        <g className="swim" fill="#231945">
          {[[0, 0, 1], [90, 46, 0.8], [130, -40, 0.9], [220, 10, 0.75], [260, 74, 0.7]].map(([x, y, s]) => (
            <path key={x} transform={`translate(${860 + x} ${470 + y}) scale(${s})`} d="M0 0-24-16Q-16 0-24 16ZM-4 0Q24-22 62 0 24 22-4 0Z" />
          ))}
        </g>
      </g>
      <path d={enso(X, Y, R + 28, 40)} fill="#B8B0F0" className="ring" />
      {/* the guest */}
      <path d="M960 1300Q960 960 1110 905 1160 886 1162 852 1108 820 1106 742 1108 640 1206 640T1306 742Q1304 820 1250 852 1252 886 1302 905 1452 960 1452 1300Z" fill="#0F0A20" />
    </svg>
  )
}
