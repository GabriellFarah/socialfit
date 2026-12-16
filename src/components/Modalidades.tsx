import './Modalidades.css'
import { GiWeightLiftingUp, GiCycling, GiJumpAcross, GiStairsGoal, GiMusicalNotes, GiMuscleUp } from 'react-icons/gi'

const modalidades = [
  {
    icon: <GiWeightLiftingUp />,
    title: 'Musculação',
    description:
      'Área completa com equipamentos modernos para todos os níveis. Personal trainers disponíveis para orientação.',
  },
  {
    icon: <GiCycling />,
    title: 'Bike Indoor',
    description:
      'Aulas de cycling com música envolvente e instrutores motivados. Queime calorias e fortaleça as pernas.',
  },
  {
    icon: <GiJumpAcross />,
    title: 'Jump',
    description:
      'Pule na mini-cama elástica ao ritmo da música. Trabalho cardiovascular intenso com alto gasto calórico.',
  },
  {
    icon: <GiStairsGoal />,
    title: 'Step',
    description:
      'Aulas dinâmicas com plataforma de step. Melhore coordenação, resistência e defina o corpo inteiro.',
  },
  {
    icon: <GiMusicalNotes />,
    title: 'Ritmos',
    description:
      'Dance ao som de diversos estilos musicais. Aula coletiva que une diversão e exercício em um só lugar.',
  },
  {
    icon: <GiMuscleUp />,
    title: 'Ginástica Funcional',
    description:
      'Treinamento funcional com exercícios que melhoram força, equilíbrio e flexibilidade no dia a dia.',
  },
]

export default function Modalidades() {
  return (
    <section id="modalidades" className="section">
      <div className="container">
        <h2 className="section-title">
          Nossas <span className="gradient-text">Modalidades</span>
        </h2>
        <p className="section-subtitle">
          Musculação, aulas coletivas e muito mais. Encontre a atividade ideal
          para o seu objetivo.
        </p>
        <div className="modalidades-grid">
          {modalidades.map((m) => (
            <div key={m.title} className="modalidade-card">
              <span className="modalidade-icon">{m.icon}</span>
              <h3 className="modalidade-title">{m.title}</h3>
              <p className="modalidade-description">{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
