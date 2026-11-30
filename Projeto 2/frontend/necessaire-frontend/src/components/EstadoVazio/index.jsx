import './index.css'

const ICONES = {
  carregando: (
    <>
      <circle cx="12" cy="12" r="9" strokeOpacity="0.2" />
      <path d="M12 3a9 9 0 0 1 9 9" />
    </>
  ),
  busca: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5M8 11h6" />
    </>
  ),
  sacola: (
    <>
      <path d="M5 8h14l-1 12H6L5 8z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  erro: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 16.5v.5" />
    </>
  ),
}

export default function EstadoVazio(props) {
  return (
    <div className="estado-vazio">
      <svg
        className={`estado-vazio-icone estado-vazio-icone-${props.icone}`}
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONES[props.icone]}
      </svg>
      <h2 className="estado-vazio-titulo">{props.titulo}</h2>
      <p className="estado-vazio-texto">{props.texto}</p>
      {props.textoBotao && (
        <button type="button" className="estado-vazio-botao" onClick={props.aoClicar}>
          {props.textoBotao}
        </button>
      )}
    </div>
  )
}
