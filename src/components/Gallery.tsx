import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { GALLERY_COUNT } from '../content'
import Section from './Section'

const IMGS = Array.from({ length: GALLERY_COUNT }, (_, i) =>
  `./gallery/img-${String(i + 1).padStart(2, '0')}.jpg`)

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <Section id="gallery" title="הפרויקטים שלנו">
      <div className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>button]:mb-3">
        {IMGS.map((src, i) => (
          <motion.button key={src} onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
            className="block w-full overflow-hidden rounded-xl">
            <img src={src} alt={`פרויקט LKY ${i + 1}`} loading="lazy"
                 className="w-full transition-transform duration-500 hover:scale-105" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-4">
            <motion.img key={open} src={IMGS[open]} alt=""
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="max-h-[88svh] max-w-full rounded-lg shadow-2xl" />
            <button aria-label="סגור" className="absolute top-4 end-4 text-4xl text-white/80">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
