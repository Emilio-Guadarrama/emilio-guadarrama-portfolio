import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import App from './App.jsx'

// The part of the tree the server render and the browser share. It has to match
// for hydration; `extras` are browser-only siblings that draw nothing.
export default function Root({ extras }) {
  return (
    <>
      {/* reducedMotion="user": visitors who ask for less motion get no slides or scale, only fades */}
      <MotionConfig reducedMotion="user">
        {/* Components use `m.div`, not `motion.div`: that leaves drag and layout
            animation, which the site does not use, out of the download */}
        <LazyMotion features={domAnimation} strict>
          <App />
        </LazyMotion>
      </MotionConfig>
      {extras}
    </>
  )
}
