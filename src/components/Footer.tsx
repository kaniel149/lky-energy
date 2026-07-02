export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-10 text-center text-white/60">
      <img src="./brand/logo-horizontal.png" alt="LKY Energy" className="mx-auto mb-4 h-8 brightness-0 invert opacity-80" />
      <p className="text-sm">© {new Date().getFullYear()} ל.ק.י אנרגיה · LKY Energy</p>
    </footer>
  )
}
