import { Link } from 'react-router'
import './index.css'

export default function BreadCrumb(props) {
    return (
        <nav className="bread-crumb">
            {props.itens.map((item, indice) => (
                <span key={`breadcrumb__${indice}`}>
                    {indice > 0 && ' / '}
                    {item.link ? <Link to={item.link}>{item.nome}</Link> : item.nome}
                </span>
            ))}
        </nav>
    )
}
