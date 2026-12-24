import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150 ${
        scrolled
          ? 'border-[#EEF0F5]/10 bg-[#0B0D14]'
          : 'border-[#EEF0F5]/8 bg-[#0B0D14]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <a href="#home" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/images/proskill-mark.png"
            alt="Proskill mark"
            className="h-8 w-auto object-contain"
          />
          <span className="text-[17px] font-medium leading-none tracking-tight text-[#EEF0F5]">
            {BRAND.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-normal text-[#A3A9B8] transition-colors duration-150 hover:text-[#EEF0F5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#admissions"
            className="hidden h-9 items-center justify-center rounded-[8px] bg-[#EEF0F5] px-4 text-[13px] font-medium text-[#0B0D14] transition-colors duration-150 hover:bg-white sm:inline-flex"
          >
            Enroll now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 text-[#A3A9B8] transition-colors duration-150 hover:bg-[#1A1E28] hover:text-[#EEF0F5] lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#EEF0F5]/10 bg-[#0B0D14] px-5 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#EEF0F5]/8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[15px] font-normal text-[#A3A9B8] transition-colors duration-150 hover:text-[#EEF0F5]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#admissions"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex h-11 w-full items-center justify-center rounded-[8px] bg-[#EEF0F5] px-4 text-[14px] font-medium text-[#0B0D14] transition-colors duration-150 hover:bg-white"
          >
            Enroll for {BRAND.batchDate}
          </a>
        </div>
      )}
    </header>
  )
}
