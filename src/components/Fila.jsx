
import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8081'

function Fila() {
  const [protocolo, setProtocolo] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')
  const [consultando, setConsultando] = useState(false)

  async function consultarFila(event) {
    event.preventDefault()

    const codigo = protocolo.trim().toUpperCase()

    setErro('')
    setResultado(null)

    if (!codigo) {
      setErro('Informe o protocolo da solicitação.')
      return
    }

    setConsultando(true)

    try {
      const resposta = await fetch(
        `${API_URL}/protocolo?protocolo=${encodeURIComponent(codigo)}`
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.erro || 'Protocolo não encontrado.'
        )
      }

      setResultado(dados)

    } catch (error) {
      setErro(
        error instanceof TypeError
          ? 'Servidor indisponível. Tente novamente.'
          : error.message
      )
    } finally {
      setConsultando(false)
    }
  }

  return (
    <section id="fila" className="fila">
      <div className="container fila-container">

        <div className="fila-texto">
          <span className="section-tag">
            Acompanhe seu atendimento
          </span>

          <h2>Acompanhar solicitação</h2>

          <p>
            Consulte a situação da sua solicitação de
            agendamento pelo protocolo recebido.
          </p>

          <div className="fila-resumo">
            <div style={{ overflowWrap: 'anywhere' }}>
              <span>Seu protocolo</span>
              <strong>
                {resultado ? resultado.protocolo : '--'}
              </strong>
            </div>

            <div>
              <span>Situação</span>
              <strong>
                {resultado ? resultado.status : '--'}
              </strong>
            </div>
          </div>
        </div>

        <div className="fila-card">
          <h3>Consultar protocolo</h3>

          <p>
            Informe o código recebido ao solicitar
            seu agendamento.
          </p>

          <form onSubmit={consultarFila}>
            <label htmlFor="protocolo">
              Protocolo
            </label>

            <input
              type="text"
              id="protocolo"
              placeholder="Digite seu protocolo"
              value={protocolo}
              onChange={(event) =>
                setProtocolo(event.target.value)
              }
              required
            />

            <button type="submit" disabled={consultando}>
              {consultando
                ? 'Consultando...'
                : 'Consultar solicitação'}
            </button>
          </form>

          {erro && (
            <p className="fila-erro" role="alert">
              {erro}
            </p>
          )}

          {resultado && (
            <p className="fila-status">
              <strong>Status:</strong>{' '}
              {resultado.status === 'PENDENTE'
                ? 'Aguardando confirmação da unidade.'
                : resultado.status}
            </p>
          )}

        </div>
      </div>
    </section>
  )
}

export default Fila
