import { EMAIL, WA_LINK } from '../content'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact" className="bg-gradient-to-b from-white to-peach/30">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold md:text-5xl">יש לכם פרויקט? בואו נדבר</h2>
        <p className="mt-4 text-lg text-ink/70">מענה מהיר להצעות מחיר, זמינות צוותים ולו"ז ביצוע.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={WA_LINK} target="_blank" rel="noopener" className="rounded-full bg-crimson px-10 py-4 text-lg font-bold text-white shadow-lg shadow-crimson/30 transition-transform hover:scale-105">וואטסאפ</a>
          <a href={`mailto:${EMAIL}`} className="rounded-full border-2 border-crimson px-10 py-4 text-lg font-bold text-crimson transition-colors hover:bg-crimson hover:text-white">שלחו מייל</a>
        </div>
      </div>
    </Section>
  )
}
