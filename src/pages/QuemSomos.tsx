import { useEffect } from 'react'
import PageTransition from '../components/PageTransition'
import './QuemSomos.css'
import heroImg from '../assets/gallery/foto9.jpg'
import personalImg from '../assets/gallery/foto7.jpg'
import bikeImg from '../assets/gallery/foto8.jpg'
import aulaImg from '../assets/gallery/foto11.png'

const valores = [
  {
    titulo: 'Evolução Constante',
    descricao:
      'Acreditamos que cada treino é um passo à frente. Não importa de onde você começa, o que importa é nunca parar de evoluir.',
  },
  {
    titulo: 'Comunidade',
    descricao:
      'Mais do que uma academia, somos uma comunidade. Aqui você encontra pessoas com o mesmo objetivo: ser a melhor versão de si.',
  },
  {
    titulo: 'Excelência',
    descricao:
      'Investimos nos melhores equipamentos e profissionais para garantir que sua experiência seja completa e de alto nível.',
  },
  {
    titulo: 'Acessibilidade',
    descricao:
      'Estrutura premium ao alcance de todos. Aceitamos TotalPass e oferecemos planos que cabem no seu bolso.',
  },
]

const timeline = [
  {
    ano: 'O Início',
    texto:
      'A SocialFit nasceu de um sonho: criar um espaço onde as pessoas pudessem transformar não só o corpo, mas o estilo de vida. No coração de São João de Meriti, encontramos o lugar perfeito para isso.',
  },
  {
    ano: 'A Construção',
    texto:
      'Cada detalhe foi pensado para oferecer a melhor experiência. Equipamentos Supreme e Astratech de última geração, iluminação neon que inspira, e ambientes exclusivos como a sala Power Force.',
  },
  {
    ano: 'A Inauguração',
    texto:
      'Portas abertas para a comunidade. Com balões azuis e muita energia, recebemos centenas de pessoas que confiaram no projeto desde o primeiro dia.',
  },
  {
    ano: 'Hoje',
    texto:
      'Somos mais de 11 mil seguidores nas redes e uma comunidade que cresce a cada dia. Com 6 modalidades, funcionamento 7 dias por semana e uma equipe apaixonada pelo que faz.',
  },
]

const WHATSAPP_URL =
  'https://wa.me/5521959222547?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20a%20SocialFit!'

export default function QuemSomos() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <PageTransition>
    <main className="quem-somos">
      {/* Hero */}
      <section className="qs-hero">
        <div className="qs-hero-overlay" />
        <img src={heroImg} alt="Área de cardio da Academia SocialFit" className="qs-hero-img" />
        <div className="qs-hero-content">
          <span className="hero-badge">Quem Somos</span>
          <h1 className="qs-hero-title">
            Onde evolução vira{' '}
            <span className="gradient-text">estilo de vida</span>
          </h1>
          <p className="qs-hero-desc">
            Conheça a história, os valores e a paixão por trás da SocialFit.
          </p>
        </div>
      </section>

      {/* Missão */}
      <section className="section">
        <div className="container qs-mission">
          <div className="qs-mission-text">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Nossa <span className="gradient-text">Missão</span>
            </h2>
            <p>
              A SocialFit nasceu com um propósito claro: democratizar o acesso a
              uma academia de alto padrão. Acreditamos que todo mundo merece
              treinar em um espaço moderno, com equipamentos de ponta e
              profissionais qualificados, sem precisar pagar fortunas por isso.
            </p>
            <p>
              Localizada na <strong>Rua Silvino Martins, 106</strong>, no centro
              de São João de Meriti, nossa academia é o ponto de encontro de
              quem busca saúde, bem-estar e, acima de tudo, evolução.
            </p>
          </div>
          <div className="qs-mission-image">
            <img src={personalImg} alt="Personal trainer acompanhando aluna" />
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section qs-valores-section">
        <div className="container">
          <h2 className="section-title">
            Nossos <span className="gradient-text">Valores</span>
          </h2>
          <p className="section-subtitle">
            O que nos move todos os dias a abrir as portas e dar o nosso melhor.
          </p>
          <div className="qs-valores-grid">
            {valores.map((v, i) => (
              <div key={v.titulo} className="qs-valor-card">
                <span className="qs-valor-number">0{i + 1}</span>
                <h3>{v.titulo}</h3>
                <p>{v.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estrutura */}
      <section className="section">
        <div className="container qs-estrutura">
          <div className="qs-estrutura-image">
            <img src={bikeImg} alt="Sala de Bike Indoor com iluminação neon" />
          </div>
          <div className="qs-estrutura-text">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Nossa <span className="gradient-text">Estrutura</span>
            </h2>
            <p>
              A SocialFit foi projetada para oferecer uma experiência completa.
              Cada ambiente tem sua identidade:
            </p>
            <ul className="qs-lista">
              <li>
                <strong>Área de Musculação</strong>: equipamentos Supreme com
                iluminação azul e espelhos em toda extensão.
              </li>
              <li>
                <strong>Sala Power Force</strong>: espaço exclusivo para aulas
                coletivas com iluminação neon e som envolvente.
              </li>
              <li>
                <strong>Studio de Bike Indoor</strong>: bikes Lightning Bicycle
                em uma sala imersiva com LED azul.
              </li>
              <li>
                <strong>Área de Cardio</strong>: esteiras Astratech de última
                geração com telas individuais.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section qs-timeline-section">
        <div className="container">
          <h2 className="section-title">
            Nossa <span className="gradient-text">Trajetória</span>
          </h2>
          <p className="section-subtitle">
            Do sonho à realidade. Cada etapa construiu o que somos hoje.
          </p>
          <div className="qs-timeline">
            {timeline.map((item) => (
              <div key={item.ano} className="qs-timeline-item">
                <div className="qs-timeline-marker" />
                <div className="qs-timeline-content">
                  <span className="qs-timeline-ano">{item.ano}</span>
                  <p>{item.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="qs-cta-box">
            <div className="cta-glow" />
            <img src={aulaImg} alt="Aula coletiva na SocialFit" className="qs-cta-img" />
            <div className="qs-cta-content">
              <h2>
                Faça parte da nossa{' '}
                <span className="gradient-text">comunidade</span>
              </h2>
              <p>
                Venha conhecer pessoalmente e descubra por que milhares de
                pessoas escolheram a SocialFit.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agende sua Visita
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
    </PageTransition>
  )
}
