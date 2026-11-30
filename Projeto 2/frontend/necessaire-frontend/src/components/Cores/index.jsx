import './index.css'

export default function Cores(props) {
    if (props.cores.length === 0) return null

    const visiveis = props.cores.slice(0, 4)
    const restantes = props.cores.length - visiveis.length

    let texto = `${props.cores.length} cores`
    if (props.cores.length === 1) texto = '1 cor'
    if (restantes > 0) texto = `+${restantes}`

    return (
        <div className="cores">
            {visiveis.map((cor, indice) => (
                <span
                key={`cor__${indice}`}
                className="cores-bolinha"
                style={{ backgroundColor: cor.hex }}
                title={cor.nome}
                ></span>
            ))}
            <span className='cores-texto'>{texto}</span>
        </div>
    )
}
