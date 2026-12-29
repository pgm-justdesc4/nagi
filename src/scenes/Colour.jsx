// Deeper water, darker purple: the brand's depth layers at full size.
const LAYERS = [
  { tone: '#534AB7', y: 90 },
  { tone: '#40388F', y: 370 },
  { tone: '#2E256A', y: 650 },
  { tone: '#1F163D', y: 930 },
]

const WORDS = [
  ['calm', 'nothing here asks for your attention.'],
  ['confidence', 'he has nothing left to prove.'],
  ['depth', 'there is more below than you expect.'],
]

/** Four strokes of paint that fill the screen with Nagi's colour. */
export default function Colour() {
  return (
    <div className="colour">
      <svg className="art" viewBox="0 0 1920 1080" aria-hidden="true">
        {LAYERS.map(({ tone, y }, i) => (
          <path
            key={tone}
            className="layer"
            pathLength="1"
            stroke={tone}
            strokeWidth={i === 0 || i === 3 ? 900 : 330}
            d={`M-700 ${y + (i === 0 ? -300 : i === 3 ? 300 : 0)}q400-26 900 0t900 0 900 0 900 0`}
          />
        ))}
      </svg>
      <div className="say say-purple">
        <h2>nagi is dark purple.</h2>
      </div>
      <dl className="words">
        {WORDS.map(([word, why]) => (
          <div key={word}>
            <dt>{word}</dt>
            <dd>{why}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
