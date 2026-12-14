import { useEffect, useRef, useState } from 'react'
import { useBrowserValue } from '../hooks/useBrowserValue'

/**
 * Crosshair cursor: 4 short arms and a small centre ring, drawn as one SVG
 * that sits exactly on the pointer. No spring and no trail, so it never lags.
 * White (#d8d8d8) at rest, amber (#b89060) over anything clickable.
 * Hidden on touch screens, where there is no pointer to follow.
 */
export default function Cursor() {
  const ref = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [visible,  setVisible]  = useState(false)
  const isTouch = useBrowserValue(() => window.matchMedia('(pointer: coarse)').matches, true)

  useEffect(() => {
    if (isTouch) return
    const el = ref.current

    const onMove = (e) => {
      // Write the position straight to the element: no React render per move
      if (el) el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const onOver  = (e) => {
      setHovering(!!e.target.closest('a, button, [role="button"], input, select, textarea, label'))
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [isTouch])

  if (isTouch) return null

  const color = hovering ? '#b89060' : '#d8d8d8'

  // viewBox 44×44, centre 22: ring r=3.5, then a 5.5 px gap, then 9 px arms
  const C = 22, R = 3.5, IN = 9, OUT = 18

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      <div
        ref={ref}
        aria-hidden="true"
        style={{
          position:      'fixed',
          top:           0,
          left:          0,
          width:         44,
          height:        44,
          pointerEvents: 'none',
          zIndex:        10000,
          opacity:       visible ? 1 : 0,
          transition:    'opacity 0.15s ease',
        }}
      >
        <svg viewBox="0 0 44 44" width="44" height="44" style={{ display: 'block' }}>
          <g stroke={color} strokeWidth="1.75" strokeLinecap="round" fill="none" style={{ transition: 'stroke 0.12s ease' }}>
            <line x1={C} y1={C - OUT} x2={C} y2={C - IN} />
            <line x1={C} y1={C + IN} x2={C} y2={C + OUT} />
            <line x1={C - OUT} y1={C} x2={C - IN} y2={C} />
            <line x1={C + IN} y1={C} x2={C + OUT} y2={C} />
            <circle cx={C} cy={C} r={R} strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </>
  )
}
