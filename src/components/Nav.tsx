import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#services', label: 'שירותים' },
  { href: '#gallery', label: 'פרויקטים' },
  { href: '#about', label: 'אודות' },
  { href: '#contact', label: 'צור קשר' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur shadow-sm' : 'bg-transparent'}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top"><img src="./brand/logo-horizontal.png" alt="LKY Energy" className={`h-9 w-auto transition-all ${scrolled ? '' : 'brightness-0 invert'}`} /></a>
        <ul className={`hidden gap-8 text-sm font-medium md:flex ${scrolled ? 'text-ink' : 'text-white'}`}>
          {LINKS.map(l => <li key={l.href}><a href={l.href} className="hover:text-sunset transition-colors">{l.label}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}
