'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export default function NavbarClient() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)

      const sections = document.querySelectorAll('section[id]')
      const scrollPos = window.scrollY + 120
      let current = ''

      sections.forEach((section) => {
        const el = section as HTMLElement
        const top = el.offsetTop
        const height = el.offsetHeight
        if (scrollPos >= top && scrollPos < top + height) {
          current = el.id
        }
      })

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4

      if (atBottom) {
        setActive('#contact')
      } else if (current) {
        setActive(`#${current}`)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Node
      const nav = document.getElementById('navLinks')
      const toggle = document.getElementById('menuToggle')
      if (nav && toggle && !nav.contains(target) && !toggle.contains(target) && open) {
        setOpen(false)
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function handleLinkClick() {
    setOpen(false)
  }

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#home" className="logo">
          AS
        </a>
        <nav className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${active === link.href ? ' active' : ''}`}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className={`menu-toggle${open ? ' open' : ''}`}
          id="menuToggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}