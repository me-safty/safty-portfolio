import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { type ReactNode, useRef } from 'react'
import { type GlyphName, SectionGlyph } from './Tiles'

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ children, glyph }: { children: ReactNode; glyph?: GlyphName }) {
  return (
    <h2 className="flex items-center gap-2.5 text-sm text-dim">
      {glyph && <SectionGlyph name={glyph} />}
      {children}
    </h2>
  )
}

export function Section({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.2, 1, 1, 0.2])
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.94, 1, 1, 0.94])
  const y = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [60, 0, 0, -60])
  const still = useReducedMotion()
  return (
    <motion.section
      ref={ref}
      id={id}
      data-snap
      style={still ? undefined : { opacity, scale, y }}
      className="flex min-h-svh flex-col justify-center py-16"
    >
      {children}
    </motion.section>
  )
}
