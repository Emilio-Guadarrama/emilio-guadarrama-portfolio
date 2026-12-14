import { MotionConfig } from 'framer-motion'
import App from './App.jsx'

// The part of the tree the server render and the browser share. It has to match
// for hydration; `extras` are browser-only siblings that draw nothing.
export default function Root({ extras }) {
  return (
    <>
      {/* reducedMotion="user": visitors who ask for less motion get no slides or scale, only fades */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
      {extras}
    </>
  )
}
