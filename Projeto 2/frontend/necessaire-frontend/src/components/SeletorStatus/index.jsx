import { STATUS } from '../../utilidades'
import './index.css'

export default function SeletorStatus(props) {
  return (
    <div className="seletor-status">
      {STATUS.map((opcao) => (
        <button
          type="button"
          key={`status__${opcao.valor}`}
          className={opcao.valor === props.selecionado ? 'seletor-status-opcao seletor-status-opcao-ativa' : 'seletor-status-opcao'}
          onClick={() => props.aoSelecionar(opcao.valor)}
        >
          {opcao.rotulo}
          {props.contagem && <span className="seletor-status-contagem">{props.contagem[opcao.valor]}</span>}
        </button>
      ))}
    </div>
  )
}
