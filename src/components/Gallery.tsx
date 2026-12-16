import { useState, useCallback, useEffect } from 'react'
import './Gallery.css'
import foto1 from '../assets/gallery/foto1.jpg'
import foto2 from '../assets/gallery/foto2.jpg'
import foto3 from '../assets/gallery/foto3.jpg'
import foto4 from '../assets/gallery/foto4.jpg'
import foto5 from '../assets/gallery/foto5.jpg'
import foto6 from '../assets/gallery/foto6.jpg'
import foto7 from '../assets/gallery/foto7.jpg'
import foto8 from '../assets/gallery/foto8.jpg'
import foto9 from '../assets/gallery/foto9.jpg'

const photos = [
  { src: foto1, alt: 'Fachada da Academia SocialFit', label: 'Nossa Fachada' },
  { src: foto7, alt: 'Personal trainer acompanhando aluna no leg press', label: 'Personal Trainer' },
  { src: foto8, alt: 'Sala de Bike Indoor com iluminação neon azul', label: 'Bike Indoor' },
  { src: foto9, alt: 'Esteiras Astratech na área de cardio', label: 'Área de Cardio' },
  { src: foto2, alt: 'Aula coletiva na sala Power Force', label: 'Aulas Coletivas' },
  { src: foto3, alt: 'Área de musculação com equipamentos Supreme', label: 'Equipamentos' },
  { src: foto4, alt: 'Alunos treinando juntos na academia', label: 'Nossos Alunos' },
  { src: foto5, alt: 'Área de treino de musculação', label: 'Área de Treino' },
  { src: foto6, alt: 'Aluna treinando musculação', label: 'Musculação' },
]

export default function Gallery() {
  const [active, setActive] = useState(0)
  const total = photos.length

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + total) % total)
  }, [total])

  const next = useCallback(() => {
    setActive((i) => (i + 1) % total)
  }, [total])

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  const getPosition = (index: number) => {
    const diff = ((index - active) % total + total) % total
    if (diff === 0) return 'center'
    if (diff === 1) return 'right'
    if (diff === total - 1) return 'left'
    if (diff === 2) return 'far-right'
    if (diff === total - 2) return 'far-left'
    return 'hidden'
  }

  return (
    <section id="galeria" className="section">
      <div className="container">
        <h2 className="section-title">
          Conheça nosso <span className="gradient-text">Espaço</span>
        </h2>
        <p className="section-subtitle">
          Um ambiente completo e motivador para você alcançar seus objetivos.
          Venha conhecer pessoalmente!
        </p>

        <div className="carousel">
          <div className="carousel-track">
            {photos.map((photo, i) => (
              <div
                key={photo.label}
                className={`carousel-slide carousel-${getPosition(i)}`}
                onClick={() => {
                  const pos = getPosition(i)
                  if (pos === 'left' || pos === 'far-left') prev()
                  if (pos === 'right' || pos === 'far-right') next()
                }}
              >
                <img src={photo.src} alt={photo.alt} draggable={false} />
              </div>
            ))}
          </div>

          <button className="carousel-btn carousel-btn-left" onClick={prev} aria-label="Anterior">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="carousel-btn carousel-btn-right" onClick={next} aria-label="Próximo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 6 15 12 9 18" />
            </svg>
          </button>

          <div className="carousel-dots">
            {photos.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Foto ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
