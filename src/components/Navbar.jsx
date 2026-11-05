import { useEffect, useRef, useState } from 'react'
import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { CloseIcon, CrownIcon, MenuIcon } from './ui/Icons.jsx'

export default function Navbar() {
  const { nav, cta, links, wordmark, wordmarkSuffix } = business
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header ref={headerRef} className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav__bar">
        <a className="wordmark" href="#inicio" onClick={close}>
          <CrownIcon />
          <span>
            {wordmark} <span className="wordmark__suffix">{wordmarkSuffix}</span>
          </span>
        </a>

        <nav className="nav__links">
          {nav.links.map((link) => (
            <a key={link.href} className="nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__cta">
          <Button href={links.directions}>{cta.primary}</Button>
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-panel"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav id="nav-panel" className={`nav__panel ${open ? 'is-open' : ''}`}>
        {nav.links.map((link) => (
          <a key={link.href} className="nav__link" href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
        <Button href={links.directions} onClick={close}>
          {cta.primary}
        </Button>
      </nav>
    </header>
  )
}
