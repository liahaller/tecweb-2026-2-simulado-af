import { useState } from 'react'
import { useNavigate } from 'react-router'
import { API, CATEGORIAS, SELOS } from '../../utilidades'
import CartaoCategoria from '../../components/CartaoCategoria'
import Selo from '../../components/Selo'
import './index.css'
import axios from 'axios'

export default function Inicio() {
    const [ativo, setAtivo] = useState(false)
    const [aviso, setAviso] = useState('')
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [busca, setBusca] = useState('')
    const navigate = useNavigate()

    function enviarBusca(event) {
        event.preventDefault()
        navigate(`/produtos?nome=${encodeURIComponent(busca)}`)
    }

    function enviarCadastro(event) {
        event.preventDefault()
        if (ativo === true) {
            axios
                .post(`${API}/api/emails/${email}/`, {email:email})
                .then(() => {
                    setEmail('')
                    setNome('')
                    setAtivo(false)
                    setAviso('Cadastro realizado com sucesso! Você não receberá mais mensagens promocionais')
                })
        }
        else {
            axios
                .post(`${API}/api/emails/`, {nome:nome, email:email})
                .then(() => {
                    setEmail('')
                    setNome('')
                    setAtivo(false)
                    setAviso('Cadastro realizado com sucesso! :)')
                    console.log("Email cadastrado com sucesso")
                })
        }
    }

    return (
        <>
            <section className='hero'>
                <h1 className='hero-titulo'>
                    Faça seu cadastro
                </h1>
                <p className='hero-texto'>
                    Faça seu cadastro e receba emails promocionais!
                </p>
                <form className='hero-busca' onSubmit={enviarCadastro}>
                    <label className='hero-texto'>Nome
                        <input
                            type='text'
                            className='hero-input'
                            placeholder='Digite seu nome'
                            value={nome}
                            onChange={(event) => setNome(event.target.value)}
                        />
                    </label>
                    <label className='hero-texto'>Email
                        <input
                            type='text'
                            className='hero-input'
                            placeholder='Digite seu email'
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </label>
                    <label className='hero-texto'>Parar de receber mensagens promocionais
                        <input
                            type='checkbox'
                            checked={ativo}
                            onChange={(event) => setAtivo(event.target.checked)}
                        />
                    </label>
                    <button type='submit' className='hero-botao'>Criar conta</button>
                </form>
                {aviso && <h2 className='hero-texto'>{aviso}</h2>}
            </section>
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
