'use client'

import { useState, useEffect } from 'react'

const WA =
  'https://api.whatsapp.com/send/?phone=5511948149114&text=Ol%C3%A1%2C+gostaria+de+realizar+um+or%C3%A7amento%21&type=phone_number&app_absent=0'

const links = [
  { label: 'Portfólio',      href: '#portfolio'     },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre',          href: '#sobre'          },
  { label: 'Contato',        href: '#contato'        },
]

export default function Navbar() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background:   scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #1e1e1e' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#inicio"
          className="font-[family-name:var(--font-display)] font-black text-lg tracking-tight"
          style={{ color: '#f0f0f0' }}
        >
          xgabilu<span style={{ color: '#d4b896' }}>.ink</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-widest transition-colors duration-200 hover:text-[#f0f0f0]"
              style={{ color: '#5a5a5a' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest px-5 py-2 transition-all duration-200 hover:bg-[#d4b896] hover:border-[#d4b896] hover:text-[#080808]"
            style={{ border: '1px solid #f0f0f0', color: '#f0f0f0' }}
          >
            Agendar
          </a>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          <span className="block w-6 h-px transition-all duration-300" style={{ background: '#f0f0f0', transform: open ? 'rotate(45deg) translateY(8px)' : 'none' }} />
          <span className="block w-6 h-px transition-all duration-300" style={{ background: '#f0f0f0', opacity: open ? 0 : 1 }} />
          <span className="block w-6 h-px transition-all duration-300" style={{ background: '#f0f0f0', transform: open ? 'rotate(-45deg) translateY(-8px)' : 'none' }} />
        </button>
      </div>

      {open && (
        <div
          className="md:hidden px-6 py-6 flex flex-col gap-6"
          style={{ background: '#080808', borderTop: '1px solid #1e1e1e' }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-widest transition-colors hover:text-[#f0f0f0]"
              style={{ color: '#5a5a5a' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest px-5 py-3 text-center transition-colors hover:bg-[#d4b896] hover:text-[#080808]"
            style={{ border: '1px solid #f0f0f0', color: '#f0f0f0' }}
          >
            Agendar
          </a>
        </div>
      )}
    </header>
  )
}
