import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { cn } from '../lib/utils'
import useActiveSection from '../hooks/useActiveSection'

const NAV_LINKS = ['Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const active = useActiveSection()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-bg-primary/80 backdrop-blur-md border-b border-white/10">
      {/* Logo */}
      <a href="#home" className="font-syne text-xl font-extrabold tracking-tight text-white">
        {/* V<span className="text-accent-purple">.</span>Deep */}
        Vaishnav Deep
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {NAV_LINKS.map((item) => {
          const id = item.toLowerCase()
          return (
            <li key={item}>
              <a
                href={`#${id}`}
                className={cn(
                  'text-sm tracking-widest transition-colors duration-200 font-normal',
                  active === id ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                )}
              >
                {item}
              </a>
            </li>
          )
        })}
      </ul>

      {/* Hire me button */}
      <a
        href="mailto:deepvaishnav08@gmail.com"
        className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-purple text-white text-sm font-medium hover:bg-accent-purple/80 transition-colors duration-200"
      >
        Hire Me
      </a>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-gray-400 hover:text-white transition-colors"
      >
        {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg-surface border-b border-white/10 px-6 py-6 flex flex-col gap-5 md:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-400 hover:text-white tracking-widest transition-colors duration-200"
            >
              {item}
            </a>
          ))}
          <a
            href="mailto:deepvaishnav08@gmail.com"
            className="px-5 py-2.5 rounded-lg bg-accent-purple text-white text-sm font-medium text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
