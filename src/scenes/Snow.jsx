import { useEffect, useRef } from 'react'

/** Marine snow: slow specks that keep the deep from looking like an empty slide. */
export default function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const specks = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      v: 0.004 + Math.random() * 0.01,
      a: 0.08 + Math.random() * 0.3,
    }))
    let frame
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      if (still) draw(last)
    }
    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const { width: w, height: h } = canvas
      g.clearRect(0, 0, w, h)
      g.fillStyle = '#B8B0F0'
      for (const s of specks) {
        s.y = (s.y + s.v * dt) % 1
        g.globalAlpha = s.a
        g.beginPath()
        g.arc(s.x * w, s.y * h, (s.r * h) / 1080, 0, Math.PI * 2)
        g.fill()
      }
      if (!still) frame = requestAnimationFrame(draw)
    }

    resize()
    if (!still) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="snow" ref={ref} aria-hidden="true" />
}
