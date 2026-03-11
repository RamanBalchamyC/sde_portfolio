import { useState, useEffect } from 'react'
import './Navbar.css'

const LINKS = [
  { href: '#about',      label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#skills',     label: 'Skills' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__inner">

        {/* Logo */}
        <a href="#hero" className="nav__logo">
          <span className="nav__logo-text">RB</span>
          <span className="nav__logo-dot" />
        </a>

        {/* Desktop links */}
        <nav className="nav__links">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav__link">{l.label}</a>
          ))}
          <a href="#contact" className="nav__cta">Hire Me</a>
        </nav>

        {/* Mobile burger */}
        <button
          className={`nav__burger ${open ? 'nav__burger--x' : ''}`}
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="nav__drawer">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav__drawer-link" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary nav__drawer-cta" onClick={() => setOpen(false)}>
            Hire Me
          </a>
        </div>
      )}
    </header>
  )
}