import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              Social<span className="gradient-text">Fit</span>
            </Link>
            <p className="footer-tagline">
              Onde evolução vira estilo de vida. Musculação, aulas coletivas e
              muito mais em São João de Meriti.
            </p>
          </div>

          <div className="footer-links">
            <h4>Navegação</h4>
            <a href="/#modalidades">Modalidades</a>
            <a href="/#horarios">Horários</a>
            <a href="/#localizacao">Localização</a>
            <Link to="/quem-somos">Quem Somos</Link>
          </div>

          <div className="footer-links">
            <h4>Modalidades</h4>
            <span>Musculação</span>
            <span>Bike Indoor</span>
            <span>Jump</span>
            <span>Ritmos</span>
            <span>Ginástica Funcional</span>
          </div>

          <div className="footer-links">
            <h4>Contato</h4>
            <a
              href="https://www.instagram.com/academia.socialfit/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/5521959222547"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <span>(21) 2756-2168</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Academia SocialFit. Todos os
            direitos reservados.
          </p>
          <p className="footer-address">
            Rua Silvino Martins, 106, Centro, São João de Meriti, RJ
          </p>
        </div>
      </div>
    </footer>
  )
}
