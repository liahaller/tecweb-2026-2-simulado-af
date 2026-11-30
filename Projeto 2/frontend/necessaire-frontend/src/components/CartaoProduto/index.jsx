import { Link } from 'react-router'
import Cores from '../../components/Cores'
import ImagemProduto from '../../components/ImagemProduto'
import { formatarPreco } from '../../utilidades'
import './index.css'

export default function CartaoProduto(props) {
    const corPrincipal = props.cores.length > 0 ? props.cores[0].hex : '#F3D3E0'
    return (
        <Link to={`/produto/${props.id}`} className="cartao-produto">
            <div className='cartao-produto-imagem'>
                <ImagemProduto imagem={props.imagem} nome={props.nome} cor={corPrincipal} classeCirculo='cartao-produto-circulo' />
            </div>
            <h3 className="cartao-produto-nome">{props.nome}</h3>
            {props.preco ? (
                <p className='cartao-produto-preco'>{formatarPreco(props.preco)}</p>
            ) : (
                <p className='cartao-produto-sem-preco'>preço indisponível</p>
            )}
            <Cores cores={props.cores} />
        </Link>
    )
}
