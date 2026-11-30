import './index.css'

export default function Estrelas(props) {
  const estrelas = [1, 2, 3, 4, 5]

  // Com aoSelecionar as estrelas viram botões (para dar nota no modal de editar)
  if (props.aoSelecionar) {
    return (
      <div className="estrelas estrelas-editaveis">
        {estrelas.map((n) => (
          <button
            type="button"
            key={`estrela__${n}`}
            className={n <= props.nota ? 'estrela estrela-preenchida' : 'estrela'}
            onClick={() => props.aoSelecionar(n)}
          >
            ★
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="estrelas">
      {estrelas.map((n) => (
        <span key={`estrela__${n}`} className={n <= props.nota ? 'estrela estrela-preenchida' : 'estrela'}>
          ★
        </span>
      ))}
    </div>
  )
}
