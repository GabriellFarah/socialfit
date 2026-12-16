import './Schedule.css'

const horarios = [
  { dia: 'Segunda a Sexta', horario: '05:30 às 22:00' },
  { dia: 'Sábado', horario: '08:00 às 14:00' },
  { dia: 'Domingo', horario: '08:00 às 12:00' },
]

const diferenciais = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    text: 'Aberto 7 dias por semana',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    text: 'Aulas coletivas incluídas',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    text: 'Aceita TotalPass',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    text: 'Wi-Fi gratuito',
  },
]

export default function Schedule() {
  return (
    <section id="horarios" className="section">
      <div className="container">
        <h2 className="section-title">
          Horários de <span className="gradient-text">Funcionamento</span>
        </h2>
        <p className="section-subtitle">
          Treine no seu melhor horário. Abrimos cedo e fechamos tarde para
          caber na sua rotina.
        </p>

        <div className="schedule-wrapper">
          <div className="schedule-table-container">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Dia</th>
                  <th>Horário</th>
                </tr>
              </thead>
              <tbody>
                {horarios.map((h) => (
                  <tr key={h.dia}>
                    <td>{h.dia}</td>
                    <td className="horario-value">{h.horario}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="diferenciais-box">
            <h3 className="diferenciais-title">Por que escolher a SocialFit?</h3>
            <ul className="diferenciais-list">
              {diferenciais.map((d) => (
                <li key={d.text} className="diferencial-item">
                  <span className="diferencial-icon">{d.icon}</span>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
