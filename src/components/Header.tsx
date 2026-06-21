import { useEffect, useState } from 'react'

const navLinks = [
  { href: '#strength', label: 'Why Pulsar' },
  { href: '#blend', label: 'Formula' },
  { href: '#ingredients', label: 'Ingredients' },
  { href: '#life', label: 'When to eat' },
  { href: '#buy', label: 'Bundles' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-energy">
            <span className="h-2.5 w-2.5 rounded-full bg-ink" />
          </span>
          <span className="font-display text-xl text-white-ish">Pulsar</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-fog-dim transition-colors hover:text-volt"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#buy"
          className="rounded-full bg-volt px-5 py-2 text-sm font-bold tracking-wide text-ink transition hover:bg-cyan"
        >
          Shop now
        </a>
      </div>
    </header>
  )
}
