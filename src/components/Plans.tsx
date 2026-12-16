import './Plans.css'

const plans = [
  {
    name: 'Starter',
    price: 'Grátis',
    period: '',
    description: 'Perfeito para começar sua jornada fitness.',
    features: [
      'Acesso a treinos básicos',
      'Acompanhamento de progresso',
      'Comunidade SocialFit',
      'Suporte por email',
    ],
    highlighted: false,
    cta: 'Começar Grátis',
  },
  {
    name: 'Pro',
    price: 'R$ 29',
    period: '/mês',
    description: 'Para quem quer resultados sérios.',
    features: [
      'Treinos personalizados ilimitados',
      'Plano nutricional completo',
      'Relatórios avançados',
      'Desafios exclusivos',
      'Suporte prioritário',
    ],
    highlighted: true,
    cta: 'Assinar Pro',
  },
  {
    name: 'Elite',
    price: 'R$ 59',
    period: '/mês',
    description: 'Experiência completa com personal.',
    features: [
      'Tudo do plano Pro',
      'Personal trainer online',
      'Videochamadas semanais',
      'Plano 100% individualizado',
      'Acesso antecipado a novidades',
      'Badge Elite na comunidade',
    ],
    highlighted: false,
    cta: 'Assinar Elite',
  },
]

export default function Plans() {
  return (
    <section id="plans" className="section">
      <div className="container">
        <h2 className="section-title">
          Escolha seu <span className="gradient-text">plano</span>
        </h2>
        <p className="section-subtitle">
          Comece gratuitamente e evolua quando estiver pronto. Sem surpresas, cancele quando quiser.
        </p>
        <div className="plans-grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`plan-card ${plan.highlighted ? 'plan-highlighted' : ''}`}
            >
              {plan.highlighted && <span className="plan-badge">Mais Popular</span>}
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-price">
                <span className="price-value">{plan.price}</span>
                {plan.period && <span className="price-period">{plan.period}</span>}
              </div>
              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className="check">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} plan-btn`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
