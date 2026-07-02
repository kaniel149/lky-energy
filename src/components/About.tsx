import { motion } from 'motion/react'
import { ABOUT } from '../content'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title={ABOUT.title} className="bg-cream">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 md:flex-row">
        <motion.img src="./brand/logo-icon.png" alt="LKY"
          initial={{ opacity: 0, rotate: -8 }} whileInView={{ opacity: 1, rotate: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="w-40 shrink-0 md:w-52" />
        <motion.p
          initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-lg leading-relaxed text-ink/80 md:text-xl">{ABOUT.body}</motion.p>
      </div>
    </Section>
  )
}
