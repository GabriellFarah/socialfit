import './Features.css'

const features = [
  {
    icon: '🏋️',
    title: 'Treinos Personalizados',
    description:
      'Planos de treino adaptados ao seu nível, objetivos e disponibilidade. Do iniciante ao avançado.',
  },
  {
    icon: '📊',
    title: 'Acompanhamento Inteligente',
    description:
      'Métricas detalhadas de evolução, gráficos de progresso e relatórios semanais automáticos.',
  },
  {
    icon: '🥗',
    title: 'Nutrição Integrada',
    description:
      'Planos alimentares alinhados aos seus treinos. Contador de calorias e macros simplificado.',
  },
  {
    icon: '👥',
    title: 'Comunidade Ativa',
    description:
      'Conecte-se com outros atletas, compartilhe conquistas e participe de desafios em grupo.',
  },
  {
    icon: '🎯',
    title: 'Metas e Desafios',
    description:
      'Defina objetivos claros e acompanhe seu progresso com desafios semanais e mensais.',
  },
  {
    icon: '📱',
    title: 'Acesso em Qualquer Lugar',
    description:
      'Plataforma 100% responsiva. Treine na academia, em casa ou ao ar livre com acesso total.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <h2 className="section-title">
          Tudo que você precisa para <span className="gradient-text">evoluir</span>
        </h2>
        <p className="section-subtitle">
          Ferramentas poderosas para transformar sua rotina fitness em resultados
          reais e duradouros.
        </p>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-description">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
