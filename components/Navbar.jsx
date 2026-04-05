'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'The Advantage', href: '#advantage' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 md:px-8 py-2 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <a href="#">
          <Image src="/logo.jpg" alt="A ONE Glass" width={120} height={48} className="object-contain h-12 w-auto" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-x-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-500 font-medium hover:text-[#1B365D] transition-colors duration-300 font-label uppercase text-[10px] tracking-[0.1em]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Call button – desktop */}
          <a
            href="tel:+918288835603"
            className="hidden md:inline-block bg-gradient-to-br from-primary to-primary-container text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:scale-102 transition-all duration-200"
          >
            Call Us
          </a>

          {/* Hamburger – mobile */}
          <button
            className="md:hidden p-2 rounded-lg text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="material-symbols-outlined text-2xl">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-outline-variant/10 px-6 pb-6 pt-2 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-[#1B365D] font-semibold font-label uppercase text-xs tracking-widest border-b border-surface-container-low last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+918288835603"
            className="block mt-4 text-center bg-gradient-to-br from-primary to-primary-container text-white px-6 py-3 rounded-lg font-bold text-sm"
          >
            Call Us
          </a>
        </div>
      )}
    </nav>
  )
}
