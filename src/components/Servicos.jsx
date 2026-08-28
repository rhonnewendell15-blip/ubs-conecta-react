import { Syringe, Stethoscope, HeartPulse, Pill } from 'lucide-react'

function Servicos({ onVerVacinacao }) {
  const servicos = [
    {
      titulo: 'Vacinação',
      descricao:
        'Informações sobre vacinação, atualização da caderneta e campanhas disponíveis na unidade.',
      icone: Syringe,
      link: '#campanhas',
      botao: 'Ver informações →',
    },
    {
      titulo: 'Consulta médica',
      descricao:
        'Consulte informações sobre atendimento médico, horários e possibilidades de agendamento.',
      icone: Stethoscope,
      link: '#agendamento',
      botao: 'Agendar atendimento →',
    },
    {
      titulo: 'Enfermagem',
      descricao:
        'Acompanhamento, orientações, procedimentos e cuidados realizados pela equipe de enfermagem.',
      icone: HeartPulse,
      link: '#agendamento',
      botao: 'Saiba mais →',
    },
    {
      titulo: 'Farmácia',
      descricao:
        'Informações sobre medicamentos disponibilizados e orientações para retirada na unidade.',
      icone: Pill,
      link: '#contato',
      botao: 'Consultar unidade →',
    },
  ]

  function handleClique(event, servico) {
    if (servico.titulo === 'Vacinação') {
      event.preventDefault()

      onVerVacinacao?.()

      setTimeout(() => {
        document
          .getElementById('campanhas')
          ?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <section id="servicos" className="servicos">
      <div className="container">
        <div className="section-header">
          <h2>Serviços da UBS</h2>

          <p>
            Confira alguns dos principais serviços disponíveis para atender você
            e sua família.
          </p>
        </div>

        <div className="servicos-grid">
          {servicos.map((servico) => {
            const Icone = servico.icone

            return (
              <div className="servico-card" key={servico.titulo}>
                <div className="servico-icone">
                  <Icone size={30} strokeWidth={1.8} />
                </div>

                <h3>{servico.titulo}</h3>

                <p>{servico.descricao}</p>

                <a
                  href={servico.link}
                  onClick={(event) => handleClique(event, servico)}
                >
                  {servico.botao}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Servicos