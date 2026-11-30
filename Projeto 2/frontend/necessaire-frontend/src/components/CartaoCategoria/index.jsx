import { Link } from 'react-router'
import './index.css'

export default function CartaoCategoria(props) {
  return (
    <Link to={`/produtos?tipo=${props.tipo}`} className="cartao-categoria">
      <span className="cartao-categoria-cor" style={{ backgroundColor: props.cor }}></span>
      <div>
        <h3 className="cartao-categoria-nome">{props.nome}</h3>
        <p className="cartao-categoria-tipo">{props.tipo}</p>
      </div>
    </Link>
  )
}
