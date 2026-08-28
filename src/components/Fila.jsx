import { useState } from 'react'

function Fila() {
  const [protocolo, setProtocolo] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')

  function consultarFila(event) {
    event.preventDefault()

    const protocoloDigitado = protocolo.trim().toUpperCase()

    if (!protocoloDigitado) {
      setErro('Informe o protocolo para consultar a fila.')
      setResultado(null)
      return
    }

    const agendamentosSalvos =
      JSON.parse(localStorage.getItem('agendamentosUBS')) || []

    const agendamentoEncontrado = agendamentosSalvos.find(
      (agendamento) =>
        agendamento.protocolo === protocoloDigitado
    )

    if (!agendamentoEncontrado) {
      setErro(
        'Protocolo não encontrado. Verifique o código informado.'
      )
      setResultado(null)
      return
    }

    setErro('')

    setResultado({
      senha: agendamentoEncontrado.protocolo,
      posicao: agendamentoEncontrado.posicao,
      tempo: agendamentoEncontrado.tempo,
      status: agendamentoEncontrado.status,
    })
  }

  return (
    <section id="fila" className="fila">
      <div className="container fila-container">

        <div className="fila-texto">
          <span className="section-tag">
            Acompanhe seu atendimento
          </span>

          <h2>Acompanhar fila</h2>

          <p>
            Consulte sua posição na fila e acompanhe uma estimativa do tempo de
            espera para o atendimento.
          </p>

          <div className="fila-resumo">
            <div>
              <span>Sua senha</span>
              <strong>
                {resultado ? resultado.senha : '--'}
              </strong>
            </div>

            <div>
              <span>Posição na fila</span>
              <strong>
                {resultado ? `${resultado.posicao}º` : '--'}
              </strong>
            </div>

            <div>
              <span>Tempo estimado</span>
              <strong>
                {resultado ? resultado.tempo : '--'}
              </strong>
            </div>
          </div>
        </div>

        <div className="fila-card">
          <h3>Consulte sua senha ou protocolo</h3>

          <p>
            Informe o código recebido no atendimento para visualizar sua posição
            na fila.
          </p>

          <form onSubmit={consultarFila}>
            <label htmlFor="protocolo">
              Senha ou protocolo
            </label>

            <input
              type="text"
              id="protocolo"
              placeholder="Ex.: UBS-1234"
              value={protocolo}
              onChange={(event) =>
                setProtocolo(event.target.value)
              }
            />

            <button type="submit">
              Consultar fila
            </button>
          </form>

          {erro && (
            <p className="fila-erro">
              {erro}
            </p>
          )}

          {resultado && (
            <p className="fila-status">
              <strong>Status:</strong>{' '}
              {resultado.status}
            </p>
          )}
        </div>

      </div>
    </section>
  )
}

export default Fila