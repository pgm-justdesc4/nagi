import { useEffect, useState } from 'react'

const NEXT = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter']
const BACK = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace']

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen?.()
}

/** Keyboard, clicker and mouse control. The step lives in the URL hash, so a refresh keeps your place. */
export function usePresentation(total) {
  const fromHash = () => Math.min(Math.max(Number(location.hash.slice(1)) || 0, 0), total - 1)
  const [state, setState] = useState(() => ({ step: fromHash(), run: 0 }))

  useEffect(() => {
    history.replaceState(null, '', `#${state.step}`)
  }, [state.step])

  useEffect(() => {
    const next = () => setState((s) => (s.step < total - 1 ? { ...s, step: s.step + 1 } : s))
    const rebuildAt = (pick) => setState((s) => ({ step: pick(s.step), run: s.run + 1 }))

    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      if (NEXT.includes(e.key)) next()
      else if (BACK.includes(e.key)) rebuildAt((s) => Math.max(s - 1, 0))
      else if (e.key === 'Home') rebuildAt(() => 0)
      else if (e.key.toLowerCase() === 'f') toggleFullscreen()
      else return
      e.preventDefault()
    }

    // Type a step number after the # to jump straight to it while rehearsing.
    const onHash = () => rebuildAt(fromHash)

    let idle
    const onMove = () => {
      document.body.classList.remove('idle')
      clearTimeout(idle)
      idle = setTimeout(() => document.body.classList.add('idle'), 1500)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('click', next)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('mousemove', onMove)
    return () => {
      clearTimeout(idle)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', next)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('mousemove', onMove)
    }
  }, [total])

  return state
}
