import { Reveal } from './Reveal'

/* SectionHeading: the real <h2> for a section (Inter, large). Use it
 * instead of SectionLabel wherever the label is the section's title. */
export function SectionHeading({ children, id, animate = false, mb }) {
  const inner = (
    <h2 id={id} className="section-heading" style={mb != null ? { marginBottom: mb } : undefined}>
      {children}
    </h2>
  )
  return animate ? <Reveal y={10}>{inner}</Reveal> : inner
}
