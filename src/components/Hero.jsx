import fachadaUbs from '../assets/fachada-ubs.png'
function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-tag">
            Saúde • Agilidade • Cuidado
          </span>

        <h1>
  Atendimento mais simples
  <br />
  e organizado na UBS
</h1>

          <p>
            Consulte serviços, realize agendamentos e acompanhe sua posição na
            fila de atendimento.
          </p>

          <div className="hero-buttons">
            <a href="#agendamento" className="btn-primary">
              Agendar atendimento
            </a>

            <a href="#fila" className="btn-secondary">
              Acompanhar minha fila
            </a>
          </div>

          <div className="hero-info">
            <div>
              <strong>Seguro</strong>
              <span>Informações organizadas</span>
            </div>

            <div>
              <strong>Rápido</strong>
              <span>Menos tempo de espera</span>
            </div>

            <div>
              <strong>Humanizado</strong>
              <span>Cuidado mais próximo</span>
            </div>
          </div>
        </div>

    <div className="hero-imagem">
  <img src={fachadaUbs} alt="Fachada da Unidade Básica de Saúde" />
</div>
      </div>
    </section>
  )
}

export default Hero