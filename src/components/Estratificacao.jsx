import estratificacaoRisco from '../assets/estratificacao-risco.png'

function Estratificacao() {
  return (
    <section className="estratificacao">
      <div className="container estratificacao-container">
        <div className="estratificacao-imagem">
          <img
            src={estratificacaoRisco}
            alt="Material sobre estratificação de risco"
          />
        </div>

        <div className="estratificacao-texto">
          <span className="section-tag">Cuidado e prioridade</span>

          <h2>Estratificação de risco</h2>

          <p>
            A estratificação de risco auxilia na organização do atendimento,
            considerando as necessidades de cada paciente e contribuindo para
            um cuidado mais adequado na unidade.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Estratificacao