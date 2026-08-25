import { useState, useEffect } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const publicPath = import.meta.env.BASE_URL
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 2rem 0;
          transition: var(--transition);
          background: transparent;
        }

        .navbar.scrolled {
          padding: 1.2rem 0;
          background: rgba(10, 10, 10, 0.9);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.8rem;
          color: var(--paper);
          text-decoration: none;
          letter-spacing: 0.15em;
          line-height: 1;
        }

        .nav-logo span {
          color: var(--accent);
        }

        .nav-links {
          display: flex;
          gap: 3rem;
          align-items: center;
        }

        .nav-link {
          text-decoration: none;
          color: var(--muted);
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          transition: var(--transition);
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--paper);
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: var(--accent);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--paper);
          cursor: pointer;
          font-size: 1.8rem;
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            height: 100vh;
            width: 100%;
            background: var(--ink);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 2rem;
            transition: 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 999;
          }

          .nav-links.open {
            right: 0;
          }

          .mobile-toggle {
            display: block;
            z-index: 1001;
          }

          .nav-link {
            font-size: 1.5rem;
            font-family: 'Bebas Neue', sans-serif;
          }
        }
      `}</style>

      <div className="container nav-container">
        <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
          TH<span>.</span>
        </a>

        <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a href={`${publicPath}resume.pdf`} className="btn btn-ghost" style={{ padding: '0.8rem 1.5rem' }} download onClick={() => setIsMobileMenuOpen(false)}>
            <FiDownload /> Resume
          </a>
          <a href="#contact" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem', marginLeft: '1rem' }} onClick={(e) => handleNavClick(e, '#contact')}>
            Contact Me
          </a>
        </div>

        <button className="mobile-toggle" aria-label="Toggle Menu" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  )
}
