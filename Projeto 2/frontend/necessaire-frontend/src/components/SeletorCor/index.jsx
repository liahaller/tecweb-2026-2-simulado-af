import './index.css'

export default function SeletorCor(props) {
  if (props.cores.length === 0) return null

  return (
    <div className="seletor-cor">
      <p className="seletor-cor-rotulo">
        Cor: <span className="seletor-cor-nome">{props.selecionada.nome}</span>
      </p>
      <div className="seletor-cor-opcoes">
        {props.cores.map((cor, indice) => (
          <button
            type="button"
            key={`cor__${indice}`}
            className={
              cor.nome === props.selecionada.nome && cor.hex === props.selecionada.hex
                ? 'seletor-cor-opcao seletor-cor-opcao-ativa'
                : 'seletor-cor-opcao'
            }
            style={{ backgroundColor: cor.hex }}
            title={cor.nome}
            onClick={() => props.aoSelecionar(cor)}
          ></button>
        ))}
      </div>
    </div>
  )
}
