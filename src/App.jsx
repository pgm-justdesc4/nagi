import Stage from './Stage.jsx'
import { usePresentation } from './usePresentation.js'
import { STEPS } from './steps.js'

export default function App() {
  const { step, run } = usePresentation(STEPS.length)
  // Going back remounts the stage, which rebuilds every scene up to that step.
  return <Stage key={run} step={step} />
}
