import destaqueImg from './assets/equipe-ubs.png'
function Destaque() {
  return (
    <section className="destaque">
      <div className="container destaque-container">

        <div className="destaque-texto">
          <span className="section-tag">Integração e reconhecimento</span>

          <h2>UBS em destaque</h2>

          <p>
            A UBS Lidimar Baima Alves participa de ações e iniciativas voltadas
            à valorização da saúde pública e ao fortalecimento dos serviços
            oferecidos à população.
          </p>
        </div>

        <div className="destaque-imagem">
          <img
  src={destaqueImg}
  alt="Equipe da UBS Lidimar Baima Alves"
/>
        </div>

      </div>
    </section>
  )
}

export default Destaque