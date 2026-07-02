import { motion } from 'motion/react'
import { WA_LINK } from '../content'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <img src="./gallery/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-t from-crimson/80 via-ink/30 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-4 pt-24 text-center text-white"
      >
        <h1 className="text-4xl leading-tight md:text-6xl font-extrabold">
          מקימים את שדות האנרגיה<br />
          <span className="bg-gradient-to-l from-sunset to-peach bg-clip-text text-transparent">של ישראל</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85 md:text-xl">
          קבלן ביצוע לפרויקטים סולאריים קרקעיים — נעיצות, קונסטרוקציה, פאנלים ו-DC. מהיסוד ועד החיבור.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={WA_LINK} target="_blank" rel="noopener" className="rounded-full bg-sunset px-8 py-3.5 font-bold text-ink shadow-lg shadow-sunset/40 transition-transform hover:scale-105">
            דברו איתנו בוואטסאפ
          </a>
          <a href="#gallery" className="rounded-full border border-white/50 px-8 py-3.5 font-bold text-white backdrop-blur transition-colors hover:bg-white/10">
            הפרויקטים שלנו
          </a>
        </div>
      </motion.div>
    </section>
  )
}
