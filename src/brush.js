/** Brush shapes from the brand's graphic language: heavy where the brush lands, dry where it leaves. */

const f = (n) => n.toFixed(1)

export const brushLine = (x, y, w) =>
  `M${x} ${y}c${w * 0.02}-7 ${w * 0.2}-6 ${w * 0.5}-3 ${w * 0.25} 1 ${w * 0.4} 3 ${w * 0.5} 4-${w * 0.2} 0-${w * 0.35} 0-${w * 0.55} 1-${w * 0.25} 2-${w * 0.42} 5-${w * 0.45}-2Z`

/** An open ring that starts at the top right, thins out, and never quite closes. */
export function enso(cx, cy, r, weight) {
  const outer = []
  const inner = []
  const steps = 90
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = ((-62 + t * 342) * Math.PI) / 180
    const w = weight * (1 - t) ** 0.7 * (0.9 + 0.1 * Math.sin(t * 23)) + 1.2
    outer.push(`${f(cx + Math.cos(a) * (r + w * 0.4))} ${f(cy + Math.sin(a) * (r + w * 0.4))}`)
    inner.unshift(`${f(cx + Math.cos(a) * (r - w * 0.6))} ${f(cy + Math.sin(a) * (r - w * 0.6))}`)
  }
  return `M${outer.join('L')}L${inner.join('L')}Z`
}
