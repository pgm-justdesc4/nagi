import Snow from './Snow.jsx'
import Nagi from './Nagi.jsx'
import JapaneseName from './JapaneseName.jsx'
import { Listening, Military } from './Family.jsx'
import Colour from './Colour.jsx'
import Pressure from './Pressure.jsx'
import Headlights from './Headlights.jsx'
import Porthole from './Porthole.jsx'
import { Lockup } from './Ending.jsx'

function Say({ name, title, children }) {
  return (
    <div className={`say say-${name}`}>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

/**
 * Everything below the surface. The frame is a fixed 16:9 area, so drawings and Nagi stay aligned
 * on any projector; `.bleed` layers run past it to fill the screen.
 */
export default function Deep() {
  return (
    <section className="deep">
      <Snow />
      <div className="frame">
        <div className="bleed night" />
        <div className="bleed dusk" />
        <Military />
        <Listening />
        <Pressure />
        <Headlights />
        <Porthole />
        <Nagi />
        <Colour />
        <Lockup />

        <Say name="power" title="his superpower is teleporting.">
          from all that noise, to this.
        </Say>
        <Say name="meet" title="this is nagi.">
          a 32-year-old, dark purple submarine from tokyo harbour.
        </Say>
        <Say name="family" title="he comes from a family of military submarines.">
          they dreamed of missions.
        </Say>
        <Say name="lawyer" title="he dreamed of becoming a lawyer.">
          he would rather listen to you than fight.
        </Say>
        <Say name="strong" title="he trains like a gymnast.">
          the sea pushes from every side. he holds still, so you can too.
        </Say>
        <Say name="afraid" title="he is afraid of being alone in the dark." />
        <Say name="lights" title="so he carries two big headlights.">
          and he never goes down alone. that is where you come in.
        </Say>
        <Say name="place" title="he doesn’t want to impress you.">
          he wants to give you, and everyone who is tired of the noise, a place to find some peace.
        </Say>
        <div className="say say-breathe">
          <h2>leave the city on the surface.</h2>
          <h2>no signal. that’s the point.</h2>
          <h2>breathe out.</h2>
        </div>
      </div>
      <div className="gauge">
        <span className="depth-value">0</span> m below
      </div>
      <JapaneseName />
    </section>
  )
}
