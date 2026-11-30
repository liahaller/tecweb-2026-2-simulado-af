import { Link } from 'react-router'
import Estrelas from '../Estrelas'
import ImagemProduto from '../ImagemProduto'
import './index.css'

export default function CartaoNecessaire(props) {
  return (
    <div className="cartao-necessaire">
      <Link to={`/produto/${props.produtoId}`} className="cartao-necessaire-topo">
        <div className="cartao-necessaire-imagem">
          <ImagemProduto imagem={props.imagem} nome={props.nome} cor={props.corHex} classeCirculo="cartao-necessaire-circulo" />
        </div>
        <div>
          <h3 className="cartao-necessaire-nome">{props.nome}</h3>
          {props.corNome && (
            <p className="cartao-necessaire-cor">
              <span className="cartao-necessaire-bolinha" style={{ backgroundColor: props.corHex }}></span>
              {props.corNome}
            </p>
          )}
        </div>
      </Link>
      <Estrelas nota={props.nota} />
      <p className="cartao-necessaire-comentario">{props.comentario}</p>
      <div className="cartao-necessaire-acoes">
        <button type="button" className="cartao-necessaire-editar" onClick={props.aoEditar}>Editar</button>
        <button type="button" className="cartao-necessaire-remover" onClick={props.aoRemover}>Remover</button>
      </div>
    </div>
  )
}
