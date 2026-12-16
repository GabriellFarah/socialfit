import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const WHATSAPP_URL =
  'https://wa.me/5521959222547?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20SocialFit!'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const sectionLink = (hash: string, label: string) =>
    isHome ? (
      <a href={hash} onClick={closeMenu}>{label}</a>
    ) : (
      <Link to={`/${hash}`} onClick={closeMenu}>{label}</Link>
    )

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="logo">
          Social<span className="gradient-text">Fit</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          {sectionLink('#modalidades', 'Modalidades')}
          {sectionLink('#horarios', 'Horários')}
          {sectionLink('#localizacao', 'Localização')}
          <Link to="/quem-somos" onClick={closeMenu}>Quem Somos</Link>
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary header-cta"
        >
          Fale Conosco
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
