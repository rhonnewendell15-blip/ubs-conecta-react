import { useState } from 'react'
import { Clock3, Phone, MapPin, Building2 } from 'lucide-react'
import informacoesImg from '../assets/entrada-ubs.png'

function Informacoes() {
      const [cep, setCep] = useState('')
  const [enderecoCep, setEnderecoCep] = useState(null)
  const [erroCep, setErroCep] = useState('')
    async function consultarCep(event) {
    event.preventDefault()

    const cepLimpo = cep.replace(/\D/g, '')

    if (cepLimpo.length !== 8) {
      setErroCep('Digite um CEP válido com 8 números.')
      setEnderecoCep(null)
      return
    }

    try {
      setErroCep('')

      const resposta = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      )

      const dadosCep = await resposta.json()

      if (dadosCep.erro) {
        setErroCep('CEP não encontrado.')
        setEnderecoCep(null)
        return
      }

      setEnderecoCep(dadosCep)
    } catch {
      setErroCep('Não foi possível consultar o CEP.')
      setEnderecoCep(null)
    }
  }
  const dados = [
    {
      icone: Clock3,
      titulo: 'Horário de atendimento',
      texto: 'Segunda a sexta-feira, das 8h às 18h.',
    },
    {
      icone: Phone,
      titulo: 'Telefone',
      texto: '(98) 3364-1345',
    },
    {
      icone: MapPin,
      titulo: 'Endereço',
      texto: 'Rua do Sol, S/N, Presidente Juscelino - MA, 65140-000.',
    },
    {
      icone: Building2,
      titulo: 'Unidade',
      texto: 'UBS Lidimar Baima Alves',
    },
  ]

  return (
    <section id="contato" className="informacoes">
      <div className="container informacoes-container">
        <div className="informacoes-imagem">
          <img
            src={informacoesImg}
            alt="Entrada da UBS Lidimar Baima Alves"
          />
        </div>

        <div className="informacoes-conteudo">
          <span className="section-tag">Nossa unidade</span>

          <h2>Informações da UBS</h2>

          <p className="informacoes-intro">
            Consulte os principais dados da unidade antes de realizar seu
            atendimento presencial.
          </p>
<form className="cep-form" onSubmit={consultarCep}>
  <label htmlFor="cep">Consultar CEP</label>

  <div className="cep-linha">
    <input
      type="text"
      id="cep"
      placeholder="Digite o CEP"
      value={cep}
      onChange={(event) => setCep(event.target.value)}
      maxLength="9"
    />

    <button type="submit">Consultar</button>
  </div>

  {erroCep && <p className="cep-erro">{erroCep}</p>}

  {enderecoCep && (
    <div className="cep-resultado">
      <strong>Endereço encontrado:</strong>

      <span>
        {enderecoCep.logradouro}
        {enderecoCep.bairro ? `, ${enderecoCep.bairro}` : ''}
      </span>

      <span>
        {enderecoCep.localidade} - {enderecoCep.uf}
      </span>
    </div>
  )}
</form>
          <div className="informacoes-lista">
            {dados.map((dado) => {
              const Icone = dado.icone

              return (
                <div className="informacao-item" key={dado.titulo}>
                  <div className="informacao-icone">
                    <Icone size={24} strokeWidth={1.8} />
                  </div>

                  <div>
                    <strong>{dado.titulo}</strong>
                    <span>{dado.texto}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Informacoes