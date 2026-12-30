import { brushLine } from '../brush.js'
import NagiBoat, { Beams, BoatPaint } from './NagiBoat.jsx'
import Passengers from './Passengers.jsx'
import Snow from './Snow.jsx'

const WATERLINE = 846

/**
 * The ending. Nagi comes up in the harbour that has just gone quiet, people step in,
 * and he takes them down to where the last line is waiting.
 */
export default function Surfacing() {
  return (
    <section className="surfacing">
      <div className="abyss">
        <Snow />
      </div>

      {/* The same boat as above the water, in exactly the same place: it shows the part that is under. */}
      <svg className="scene below" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="sinking">
          <g className="afloat">
            <g className="beams-on">
              <Beams />
            </g>
            <g className="under">
              <NagiBoat />
            </g>
          </g>
        </g>
      </svg>

      <svg className="scene above" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <BoatPaint />
        <clipPath id="above-water">
          <rect x="-400" y="0" width="3400" height={WATERLINE} />
        </clipPath>

        <g clipPath="url(#above-water)">
          <g className="boat">
            <g className="afloat">
              <NagiBoat />
            </g>
          </g>
          {/* a floating jetty, so it rides the water together with him */}
          <g className="jetty">
            <g className="afloat">
              <rect className="gangway" x="1440" y="702" width="230" height="9" fill="#B8B0F0" />
              <path d="M1700 732V900M1800 732V900M1900 732V900" stroke="#231945" strokeWidth="16" />
              <rect x="1640" y="702" width="900" height="34" fill="#231945" stroke="#6A60C8" strokeWidth="3" />
              <path d="M1790 702V558H1762" stroke="#231945" strokeWidth="8" fill="none" />
              <circle cx="1762" cy="574" r="13" fill="#E3DFFA" />
            </g>
          </g>
          <g className="afloat">
            <Passengers />
          </g>
        </g>

        {/* the surface closes around the hull, and carries his light */}
        <g className="ripples" fill="#B8B0F0">
          <path d={brushLine(250, 846, 760)} />
          <path d={brushLine(930, 852, 760)} opacity=".8" />
          <path d={brushLine(420, 884, 620)} opacity=".5" />
          <path d={brushLine(1010, 898, 480)} opacity=".4" />
        </g>
        <g className="lit reflection" fill="#E3DFFA">
          <path d={brushLine(580, 872, 130)} opacity=".9" />
          <path d={brushLine(600, 906, 96)} opacity=".6" />
          <path d={brushLine(616, 942, 60)} opacity=".35" />
        </g>
      </svg>

      <div className="frame">
        <div className="last">
          <h2>leave the city on the surface.</h2>
          <p>
            <span lang="ja">凪</span> calm under Tokyo
          </p>
        </div>
      </div>
    </section>
  )
}
