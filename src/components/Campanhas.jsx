function Campanhas({ mostrarAviso, onVerVacinacao }) {
  const campanhas = [
    {
      destaque: 'Vacinação',
      titulo: 'Campanha de vacinação',
      descricao:
        'Mantenha sua caderneta de vacinação atualizada e consulte as campanhas disponíveis na unidade.',
      botao: 'Ver informações →',
      link: '#campanhas',
    },
    {
      destaque: 'Prevenção',
      titulo: 'Cuidados com a saúde',
      descricao:
        'Confira orientações de prevenção e cuidados importantes para você e sua família.',
      botao: 'Conhecer serviços →',
      link: '#servicos',
    },
    {
      destaque: 'Aviso',
      titulo: 'Atendimento da UBS',
      descricao:
        'Consulte informações sobre os serviços e organize seu atendimento antes de ir até a unidade.',
      botao: 'Agendar atendimento →',
      link: '#agendamento',
    },
  ]

  function handleClique(event, campanha) {
    if (campanha.titulo === 'Campanha de vacinação') {
      event.preventDefault()
      onVerVacinacao?.()
    }
  }

  return (
    <section id="campanhas" className="campanhas">
      <div className="container">

        <div className="section-header">
          <span className="section-tag">
            Informação e prevenção
          </span>

          <h2>Campanhas e avisos</h2>

          <p>
            Acompanhe campanhas, ações de prevenção e informações importantes
            para cuidar da sua saúde.
          </p>
        </div>

        <div className="campanhas-grid">
          {campanhas.map((campanha) => (
            <article
              className="campanha-card"
              key={campanha.titulo}
            >
              <span className="campanha-destaque">
                {campanha.destaque}
              </span>

              <h3>{campanha.titulo}</h3>

              <p>{campanha.descricao}</p>

              <a
                href={campanha.link}
                onClick={(event) => handleClique(event, campanha)}
              >
                {campanha.botao}
              </a>
            </article>
          ))}
        </div>

        {mostrarAviso && (
          <div className="campanha-aviso">
            <strong>Campanha de vacinação</strong>

            <p>
              Consulte a situação da sua caderneta e procure a UBS para
              informações sobre vacinas e campanhas disponíveis.
            </p>
          </div>
        )}

      </div>
    </section>
  )
}

export default Campanhas