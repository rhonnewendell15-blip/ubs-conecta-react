import { useState } from 'react'
import { MapPin } from 'lucide-react'

function Agendamento() {
  const [mensagem, setMensagem] = useState('')

  function solicitarAgendamento(event) {
    event.preventDefault()

    const form = event.target
    const servico = form.servico.value
    const data = form.data.value
    const horario = form.horario.value
    const nome = form.nome.value

    const numeroProtocolo = Math.floor(1000 + Math.random() * 9000)
    const protocolo = `UBS-${numeroProtocolo}`

    const partesData = data.split('-')
    const dataFormatada = `${partesData[2]}/${partesData[1]}/${partesData[0]}`

    const agendamentosSalvos =
      JSON.parse(localStorage.getItem('agendamentosUBS')) || []

    const posicao = agendamentosSalvos.length + 1
    const tempoMinutos = posicao * 5

    const novoAgendamento = {
      protocolo,
      nome,
      servico,
      data: dataFormatada,
      horario,
      posicao,
      tempo: `${tempoMinutos} minutos`,
      status:
        posicao === 1
          ? 'Próximo atendimento'
          : 'Aguardando atendimento',
    }

    agendamentosSalvos.push(novoAgendamento)

    localStorage.setItem(
      'agendamentosUBS',
      JSON.stringify(agendamentosSalvos)
    )

    localStorage.setItem('protocoloAgendamento', protocolo)

    setMensagem(
      `${nome}, sua solicitação para ${servico} foi registrada para o dia ${dataFormatada}, às ${horario}. Seu protocolo é ${protocolo}.`
    )

    form.reset()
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
            Escolha o serviço, a data e o horário desejado para solicitar seu
            atendimento na UBS.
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
                <strong>Menos espera</strong>
                <span>
                  Escolha o melhor período para ser atendido.
                </span>
              </div>
            </div>

            <div className="beneficio">
              <div className="beneficio-icone">
                <MapPin size={24} strokeWidth={1.8} />
              </div>

              <div>
                <strong>Atendimento na unidade</strong>
                <span>
                  Solicitação vinculada à UBS Lidimar Baima Alves.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="agendamento-card">
          <form onSubmit={solicitarAgendamento}>
            <label htmlFor="servico">
              Serviço
            </label>

            <select
              id="servico"
              name="servico"
              required
            >
              <option value="">
                Selecione um serviço
              </option>

              <option value="Consulta médica">
                Consulta médica
              </option>

              <option value="Enfermagem">
                Enfermagem
              </option>

              <option value="Vacinação">
                Vacinação
              </option>

              <option value="Pré-natal">
                Pré-natal
              </option>

              <option value="Saúde da criança">
                Saúde da criança
              </option>

              <option value="Odontologia">
                Odontologia
              </option>
            </select>

            <div className="form-linha">
              <div>
                <label htmlFor="data">
                  Data
                </label>

                <input
                  type="date"
                  id="data"
                  name="data"
                  lang="pt-BR"
                  required
                />
              </div>

              <div>
                <label htmlFor="horario">
                  Horário
                </label>

                <input
                  type="time"
                  id="horario"
                  name="horario"
                  required
                />
              </div>
            </div>

            <label htmlFor="nome">
              Nome do paciente
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Digite seu nome completo"
              required
            />

            <button type="submit">
              Solicitar agendamento
            </button>
          </form>

          {mensagem && (
            <div className="mensagem-sucesso">
              <strong>
                Agendamento solicitado com sucesso!
              </strong>

              <p>{mensagem}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Agendamento