
import { useState } from 'react'
import { MapPin } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8081'

function Agendamento() {
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function solicitarAgendamento(event) {
    event.preventDefault()

    if (enviando) return

    const form = event.currentTarget
    const servico = form.servico.value
    const data = form.data.value
    const horario = form.horario.value
    const nome = form.nome.value.trim()

    setMensagem('')
    setErro('')
    setEnviando(true)

    try {
      const resposta = await fetch(`${API_URL}/agendamentos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          nome,
          servico,
          data,
          horario
        })
      })

      const resultado = await resposta.json()

      if (!resposta.ok || !resultado.protocolo) {
        throw new Error(
          resultado.erro || 'Não foi possível registrar a solicitação.'
        )
      }

      const partesData = data.split('-')
      const dataFormatada =
        `${partesData[2]}/${partesData[1]}/${partesData[0]}`

      setMensagem({
        nome,
        servico,
        data: dataFormatada,
        horario,
        protocolo: resultado.protocolo,
        status: resultado.status
      })

      form.reset()

    } catch (error) {
      setErro(
        error instanceof TypeError
          ? 'Servidor indisponível. Verifique a conexão e tente novamente.'
          : error.message
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section id="agendamento" className="agendamento">
      <div className="container agendamento-container">
        <div className="agendamento-texto">

          <span className="section-tag">
            Planeje seu atendimento
          </span>

          <h2>Agendamento</h2>

          <p>
            Escolha o serviço, a data e o horário desejado.
            A confirmação será realizada presencialmente
            na recepção da UBS.
          </p>

          <div className="agendamento-beneficios">

            <div className="beneficio">
              <div className="beneficio-icone">✓</div>
              <div>
                <strong>Mais organização</strong>
                <span>
                  Planeje seu atendimento com antecedência.
                </span>
              </div>
            </div>

            <div className="beneficio">
              <div className="beneficio-icone">◷</div>
              <div>
                <strong>Acompanhamento da solicitação</strong>
                <span>
                  Consulte a situação pelo protocolo recebido.
                </span>
              </div>
            </div>

            <div className="beneficio">
              <div className="beneficio-icone">
                <MapPin size={24} strokeWidth={1.8} />
              </div>

              <div>
                <strong>Confirmação presencial</strong>
                <span>
                  Apresente seu protocolo e seus documentos
                  na recepção da UBS Lidimar Baima Alves.
                </span>
              </div>
            </div>

          </div>
        </div>

        <div className="agendamento-card">

          <form onSubmit={solicitarAgendamento}>

            <label htmlFor="servico">Serviço</label>

            <select id="servico" name="servico" required>
              <option value="">Selecione um serviço</option>
              <option value="Consulta médica">Consulta médica</option>
              <option value="Enfermagem">Enfermagem</option>
              <option value="Vacinação">Vacinação</option>
              <option value="Pré-natal">Pré-natal</option>
              <option value="Saúde da criança">Saúde da criança</option>
              <option value="Odontologia">Odontologia</option>
            </select>

            <div className="form-linha">

              <div>
                <label htmlFor="data">Data</label>

                <input
                  type="date"
                  id="data"
                  name="data"
                  lang="pt-BR"
                  required
                />
              </div>

              <div>
                <label htmlFor="horario">Horário</label>

                <input
                  type="time"
                  id="horario"
                  name="horario"
                  required
                />
              </div>

            </div>

            <label htmlFor="nome">Nome do paciente</label>

            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Nome completo"
              maxLength={150}
              required
            />

            <button type="submit" disabled={enviando}>
              {enviando
                ? 'Enviando solicitação...'
                : 'Solicitar agendamento'}
            </button>

            <p
              style={{
                fontSize: '12px',
                color: '#64748b',
                textAlign: 'center',
                marginTop: '14px',
                lineHeight: '1.5'
              }}
            >
              Ambiente demonstrativo para fins acadêmicos.
              Não informe dados pessoais reais.
            </p>

          </form>

          {mensagem && (
            <div className="mensagem-sucesso" role="status">

              <strong>
                Solicitação registrada com sucesso!
              </strong>

              <p>Paciente: {mensagem.nome}</p>
              <p>Serviço: {mensagem.servico}</p>
              <p>Data: {mensagem.data}</p>
              <p>Horário: {mensagem.horario}</p>

              <div
                style={{
                  textAlign: 'center',
                  padding: '14px',
                  margin: '14px 0',
                  border: '1px dashed currentColor',
                  borderRadius: '8px'
                }}
              >
                <span>Seu protocolo de agendamento</span>

                <strong
                  style={{
                    display: 'block',
                    fontSize: '28px',
                    letterSpacing: '2px',
                    marginTop: '8px'
                  }}
                >
                  {mensagem.protocolo}
                </strong>
              </div>

              <p>
                <strong>Status:</strong> {mensagem.status}
              </p>

              <p>
                <strong>Orientações para o atendimento:</strong>
              </p>

              <p>
                Compareça à recepção da UBS na data e no horário
                solicitados, portando seu protocolo, documento de
                identificação e Cartão SUS.
              </p>

              <p>
                O agendamento será confirmado após a realização
                ou atualização do cadastro na recepção.
              </p>

              <p>
                <strong>Guarde seu protocolo!</strong>
              </p>

            </div>
          )}

          {erro && (
            <p className="fila-erro" role="alert">{erro}</p>
          )}

        </div>
      </div>
    </section>
  )
}

export default Agendamento
