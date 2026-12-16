import './Testimonials.css'

const testimonials = [
  {
    name: 'Ana Carolina',
    role: 'Perdeu 15kg em 6 meses',
    text: 'O SocialFit mudou minha vida. Os treinos personalizados e o acompanhamento nutricional fizeram toda a diferença. Nunca me senti tão bem!',
    avatar: 'AC',
  },
  {
    name: 'Rafael Santos',
    role: 'Atleta amador',
    text: 'A comunidade é incrível! Ter pessoas motivando uns aos outros faz você não querer parar. Os desafios semanais me mantêm focado.',
    avatar: 'RS',
  },
  {
    name: 'Juliana Mendes',
    role: 'Personal Trainer',
    text: 'Como profissional, recomendo o SocialFit para todos os meus alunos. A plataforma facilita o acompanhamento e os resultados aparecem rápido.',
    avatar: 'JM',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <h2 className="section-title">
          Quem usa, <span className="gradient-text">recomenda</span>
        </h2>
        <p className="section-subtitle">
          Milhares de pessoas já transformaram suas vidas com o SocialFit.
        </p>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
