import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { STEPS, prepare } from './steps.js'
import Deep from './scenes/Deep.jsx'
import Harbour from './scenes/Harbour.jsx'
import Kanji from './scenes/Kanji.jsx'
import Surfacing from './scenes/Surfacing.jsx'

/** Holds every scene and plays the timeline that belongs to each step. */
export default function Stage({ step }) {
  const root = useRef(null)
  const ctx = useRef(null)
  const played = useRef(-1)
  const current = useRef(null)

  useLayoutEffect(() => {
    ctx.current = gsap.context(() => prepare(gsap.utils.selector(root)), root)
    return () => ctx.current.revert()
  }, [])

  useLayoutEffect(() => {
    const rebuilding = played.current === -1 && step > 0
    ctx.current.add(() => {
      const q = gsap.utils.selector(root)
      // An early click finishes the running scene instead of overlapping it.
      current.current?.progress(1)
      while (played.current < step) {
        played.current += 1
        const tl = STEPS[played.current](q)
        if (rebuilding || played.current < step) tl.progress(1)
        else current.current = tl
      }
    })
  }, [step])

  return (
    <main className="stage" ref={root}>
      <Deep />
      <Harbour />
      <div className="frame">
        <Kanji />
      </div>
      <Surfacing />
    </main>
  )
}
