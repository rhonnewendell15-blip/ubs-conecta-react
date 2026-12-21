function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <a href="#inicio" className="logo">
          UBS Conecta
        </a>

        <nav className="menu">
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#agendamento">Agendamento</a>
          <a href="#fila">Acompanhar solicitação</a>
          <a href="#campanhas">Campanhas</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
