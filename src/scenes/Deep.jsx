import Snow from './Snow.jsx'
import Nagi from './Nagi.jsx'
import JapaneseName from './JapaneseName.jsx'
import { Listening, Military } from './Family.jsx'
import Colour from './Colour.jsx'
import Pressure from './Pressure.jsx'
import Headlights from './Headlights.jsx'
import Porthole from './Porthole.jsx'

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
        <Military />
        <Listening />
        <Pressure />
        <Headlights />
        <Porthole />
        <Nagi />
        <Colour />

        {/* Every line stays close to the words of the backstory. */}
        <Say name="power" title="his superpower is teleporting.">
          from the busy, noisy world above to the peaceful depths below.
        </Say>
        <Say name="meet" title="this is nagi.">
          a 32-year-old, dark purple submarine based in tokyo harbour.
        </Say>
        <Say name="family" title="he comes from a family of military submarines.">
          but he has always been a bit of an outsider.
        </Say>
        <Say name="lawyer" title="he dreamed of becoming a lawyer.">
          he would rather listen and help others than fight.
        </Say>
        <Say name="strong" title="he is obsessed with gymnastics.">
          and strong enough to withstand enormous underwater pressure.
        </Say>
        <Say name="afraid" title="he secretly fears being alone in the dark." />
        <Say name="lights" title="that’s why he relies on his two big headlights." />
        <Say name="place" title="he doesn’t want to stand out or impress anyone." />
        <Say name="offer" title="he wants to offer people a place to escape the noise and simply find some peace." />
      </div>
      <div className="gauge">
        <span className="depth-value">0</span> m below
      </div>
      <JapaneseName />
    </section>
  )
}
