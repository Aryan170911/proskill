import { useState, useEffect } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BRAND } from '../data/proskillData'

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-white/12 bg-[#0B1020]'
          : 'border-white/8 bg-[#0B1020]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/images/proskill-mark.png"
            alt="Proskill mark"
            className="h-9 w-auto object-contain"
          />
          <div className="border-l border-white/15 pl-3 leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-white">
              {BRAND.name}
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.12em] text-[#8099CF] sm:block">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#admissions"
            className="hidden items-center gap-2 rounded-sm bg-[#2563EB] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#1D4ED8] sm:inline-flex"
          >
            Enroll Now
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-white hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0B1020] px-5 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col divide-y divide-white/8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-semibold text-slate-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#admissions"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-4 py-3 text-sm font-bold text-white hover:bg-[#1D4ED8]"
          >
            Enroll for {BRAND.batchDate}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  )
}
