import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CATEGORIAS, SELOS } from '../../utilidades'
import CartaoCategoria from '../../components/CartaoCategoria'
import Selo from '../../components/Selo'
import './index.css'

export default function Inicio() {
    const [busca, setBusca] = useState('')
    const navigate = useNavigate()

    function enviarBusca(event) {
        event.preventDefault()
        navigate(`/produtos?nome=${encodeURIComponent(busca)}`)
    }

    return (
        <>
            <section className='hero'>
                <h1 className='hero-titulo'>
                    Sua necessaire, <em>organizadinha.</em>
                </h1>
                <p className='hero-texto'>
                    Busque maquiagens, salve o que você já tem, o que quer comprar e o que acabou.
                </p>
                <form className='hero-busca' onSubmit={enviarBusca}>
                    <input
                        type='text'
                        className='hero-input'
                        placeholder='Buscar por nome, ex.: cloud paint'
                        value={busca}
                        onChange={(event) => setBusca(event.target.value)}
                    />
                    <button type='submit' className='hero-botao'>Buscar</button>
                </form>
                <div className='hero-selos'>
                    <span className='hero-selos-rotulo'>Selos:</span>
                    {SELOS.map((selo) => (
                        <Selo key={`selo__${selo.valor}`} link={`/produtos?selo=${encodeURIComponent(selo.valor)}`}>
                            {selo.nome}
                        </Selo>
                    ))}
                </div>
            </section>

            <section>
                <h2 className='secao-titulo'>Escolha uma categoria</h2>
                <div className='grade-categorias'>
                    {CATEGORIAS.map((categoria) => (
                        <CartaoCategoria
                            key={`categoria__${categoria.tipo}`}
                            tipo={categoria.tipo}
                            nome={categoria.nome}
                            cor={categoria.cor}
                        />
                    ))}
                </div>
            </section>
        </>
    )
}
