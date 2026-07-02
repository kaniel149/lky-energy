import { animate, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { STATS } from '../content'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: 'circOut', onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return <span ref={ref}>{n.toLocaleString('he-IL')}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="bg-gradient-to-l from-crimson to-[#7d0f33] px-4 py-16 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
            <div className="text-4xl font-extrabold text-peach md:text-5xl"><Counter value={s.value} suffix={s.suffix} /></div>
            <div className="mt-2 text-sm text-white/80 md:text-base">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
