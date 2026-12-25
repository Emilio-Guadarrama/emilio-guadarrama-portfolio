import * as m from 'framer-motion/m'

// Shown once the top is 60 px into the screen. The large top margin also counts
// everything above the screen, so a jump down the page never leaves a gap behind.
const VIEWPORT = { once: true, margin: '100000px 0px -60px 0px' }

/**
 * Reveal — fade + slide up on scroll entry (once)
 * Use for section-level blocks, headings, standalone elements.
 */
export function Reveal({ children, delay = 0, y = 22, duration = 0.5, className, style }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </m.div>
  )
}

/**
 * Stagger — parent container that fires staggered animation on children.
 * Wrap grid/list containers with this, then use <m.div variants={staggerItem}> on each child.
 */
export function Stagger({ children, stagger = 0.07, delayChildren = 0, className, style }) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden:  {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
      className={className}
      style={style}
    >
      {children}
    </m.div>
  )
}
