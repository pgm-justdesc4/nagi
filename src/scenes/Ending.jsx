import { enso } from '../brush.js'

/** What his name means, in the sky above the still harbour: where the title was. */
export function Kanji() {
  return (
    <div className="kanji">
      <svg className="art" viewBox="0 0 1920 1080" aria-hidden="true">
        <defs>
          <mask id="ring-paint" maskUnits="userSpaceOnUse" x="120" y="25" width="420" height="420">
            <circle className="stroke stroke-ring" pathLength="1" cx="330" cy="235" r="155" strokeWidth="70" transform="rotate(-64 330 235)" />
          </mask>
        </defs>
        <path d={enso(330, 235, 155, 25)} fill="#B8B0F0" mask="url(#ring-paint)" />
      </svg>
      <p className="sign" lang="ja">
        凪
      </p>
      <div className="say say-name">
        <h2>nagi</h2>
        <p>the moment the wind dies and the sea goes completely still.</p>
      </div>
    </div>
  )
}

/** The stacked lockup. Nagi himself is the mark above it. */
export function Lockup() {
  return (
    <div className="lockup">
      <p className="wordmark">NAGI</p>
      <p className="tagline">
        <span lang="ja">凪</span> calm under Tokyo
      </p>
      <p className="promise">
        we don’t sell an escape.
        <br />
        we take you below the noise.
      </p>
    </div>
  )
}
