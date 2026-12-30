import City from './City.jsx'
import { PartyBoat, Speedboat, Yacht } from './Boats.jsx'
import JapaneseName from './JapaneseName.jsx'

export default function Harbour() {
  return (
    <section className="harbour">
      <svg className="scene" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          {/* starts as "no change"; the last harbour scene turns it into Nagi's palette */}
          <filter id="his-colour" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix className="his-colour" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" />
          </filter>
        </defs>
        <City />
      </svg>

      <h1 className="cover-title">
        the quiet{' '}
        <br />
        purple submarine
      </h1>
      <p className="cover-place">tokyo harbour</p>
      <JapaneseName />

      <svg className="scene boats" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="lane lane-2">
          <Speedboat y={800} scale={0.6} hull="#00D9FF" />
        </g>
        <g className="enter-party">
          <PartyBoat />
        </g>
        <g className="enter-yacht">
          <Yacht />
        </g>
        <g className="lane lane-1">
          <Speedboat y={985} scale={1.15} hull="#FF4D00" />
        </g>
        <g className="lane lane-3">
          <Speedboat y={1040} scale={0.9} hull="#FFE100" />
        </g>
      </svg>
    </section>
  )
}
