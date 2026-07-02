import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export default function Section({ id, title, children, className = '' }: {
  id: string; title?: string; children: ReactNode; className?: string
}) {
  return (
    <section id={id} className={`px-4 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {title && (
          <motion.h2
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
            className="mb-12 text-center text-3xl font-extrabold md:text-5xl"
          >{title}</motion.h2>
        )}
        {children}
      </div>
    </section>
  )
}
