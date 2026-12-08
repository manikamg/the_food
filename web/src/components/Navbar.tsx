import { useState } from 'react'
import { Link } from '@tanstack/react-router'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Discover', href: '/discover' },
  { label: 'Our Story', href: '/about' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#10100F]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">
        {/* Logo */}
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-[0.12em] text-[#F5F0E6]">
            THE FOOD
          </span>

          <span className="mt-1 text-center text-[9px] font-medium tracking-[0.55em] text-[#D5A45E]">
            COURT
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href as '/'}
              className="group relative text-[11px] font-medium uppercase tracking-[0.18em] text-[#B7B3AA] transition-colors duration-300 hover:text-[#D5A45E]"
            >
              {link.label}

              <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#D5A45E] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center text-[#F5F0E6] md:hidden"
        >
          <div className="flex w-6 flex-col gap-[6px]">
            <span
              className={`h-px w-full bg-current transition-all duration-300 ${
                menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-all duration-300 ${
                menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`grid transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/[0.08] bg-[#10100F] px-6 py-6">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href as '/'}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm uppercase tracking-[0.15em] text-[#D8D2C7] transition-colors hover:text-[#D5A45E]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
