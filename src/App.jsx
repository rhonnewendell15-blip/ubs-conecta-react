import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Servicos from './components/Servicos'
import Agendamento from './components/Agendamento'
import Fila from './components/Fila'
import Campanhas from './components/Campanhas'
import ODS from './components/ODS'
import Estratificacao from './components/Estratificacao'
import Destaque from './Destaque'
import Informacoes from './components/Informacoes'
import Footer from './components/Footer'

function App() {
  const [mostrarCampanha, setMostrarCampanha] = useState(false)

  return (
    <>
      <Header />
      <Hero />
      <ODS />
      <Servicos onVerVacinacao={() => setMostrarCampanha(true)} />
      <Agendamento />
      <Fila />
      <Estratificacao />
      <Campanhas
  mostrarAviso={mostrarCampanha}
  onVerVacinacao={() => setMostrarCampanha(true)}
/>
      <Destaque />
      <Informacoes />
      <Footer />
    </>
  )
}

export default App