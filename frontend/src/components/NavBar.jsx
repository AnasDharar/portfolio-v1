import { useState } from 'react'
import { Link } from 'react-router-dom'

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <nav className='sticky top-4 flex backdrop-blur-sm bg-[var(--bg-main)]/75 justify-between items-center px-5 py-3 w-full rounded-full border border-[var(--border-color)] text-[var(--subtext-color)] font-gabarito z-50'>
        <Link to='/' className='font-gabarito text-[var(--text-main)] text-2xl font-bold'>
          Anas.
        </Link>

        <div className='flex items-center gap-6'>
          {/* Desktop Navigation */}
          <div className='hidden md:flex gap-5 text-base'>
            <Link to='/#exp' className='hover:text-[var(--text-main)] transition-colors duration-200'>work</Link>
            <Link to='/#projects' className='hover:text-[var(--text-main)] transition-colors duration-200'>projects</Link>
            <Link to='/#connect' className='hover:text-[var(--text-main)] transition-colors duration-200'>connect</Link>
          </div>

          {/* Hamburger Menu Button */}
          <button
            type='button'
            className='md:hidden flex flex-col gap-1 w-6 h-6 justify-center items-center cursor-pointer'
            onClick={toggleMenu}
            aria-label='Toggle menu'
            aria-expanded={isMenuOpen}
          >
            <span
              className={`block w-5 h-0.5 bg-[var(--text-main)] transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            ></span>
            <span
              className={`block w-5 h-0.5 bg-[var(--text-main)] transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            ></span>
            <span
              className={`block w-5 h-0.5 bg-[var(--text-main)] transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            ></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-20 right-4 backdrop-blur-md bg-[var(--bg-main)]/95 border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden transition-all duration-200 z-40 ${
          isMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className='flex flex-col p-5 pr-8 gap-3 text-base text-[var(--subtext-color)] font-gabarito'>
          <Link to='/#exp' className='hover:text-[var(--text-main)] transition-colors' onClick={toggleMenu}>
            work
          </Link>
          <Link to='/#projects' className='hover:text-[var(--text-main)] transition-colors' onClick={toggleMenu}>
            projects
          </Link>
          <Link to='/#connect' className='hover:text-[var(--text-main)] transition-colors' onClick={toggleMenu}>
            connect
          </Link>
        </div>
      </div>
    </>
  )
}
