import { motion } from 'motion/react'
import { SERVICES } from '../content'
import Section from './Section'

export default function Services() {
  return (
    <Section id="services" title="מה אנחנו עושים" className="bg-cream">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <motion.div key={s.title}
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.08, duration: 0.55 }}
            className="group rounded-2xl border border-peach/40 bg-white p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sunset/15">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sunset to-crimson text-2xl">{s.icon}</div>
            <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
            <p className="leading-relaxed text-ink/70">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
