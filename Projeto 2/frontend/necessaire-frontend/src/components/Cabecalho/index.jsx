import { Link, useLocation } from 'react-router'
import './index.css'

export default function Cabecalho(props) {
  const location = useLocation()
  const estaNaNecessaire = location.pathname.startsWith('/necessaire')

  return (
    <header className="cabecalho">
      <Link to="/" className="cabecalho-logo">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
        necessaire
      </Link>
      <nav className="cabecalho-nav">
        <Link to="/" className={estaNaNecessaire ? 'cabecalho-link' : 'cabecalho-link cabecalho-link-ativo'}>
          Buscar
        </Link>
        <Link to="/necessaire" className={estaNaNecessaire ? 'cabecalho-link cabecalho-link-ativo' : 'cabecalho-link'}>
          Minha necessaire <span className="cabecalho-contador">{props.contador}</span>
        </Link>
      </nav>
    </header>
  )
}
