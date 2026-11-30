import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import axios from 'axios'
import Breadcrumb from '../../components/Breadcrumb'
import CartaoProduto from '../../components/CartaoProduto'
import EstadoVazio from '../../components/EstadoVazio'
import { API, CATEGORIAS, SELOS } from '../../utilidades'
import './index.css'

export default function Produtos() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(false)

    const tipo = searchParams.get('tipo') || ''
    const [nome, setNome] = useState(searchParams.get('nome') || '')
    const [marca, setMarca] = useState(searchParams.get('marca') || '')
    const [selo, setSelo] = useState(searchParams.get('selo') || '')
    const [precoMax, setPrecoMax] = useState(searchParams.get('preco_max') || '')

    const categoria = CATEGORIAS.find((c) => c.tipo === tipo)
    const titulo = categoria ? categoria.nome : 'Resultados'
    const marcas = [...new Set(produtos.map((produto) => produto.marca))]

    function buscarProdutos() {
        setCarregando(true)
        setErro(false)
        axios
            .get(`${API}/produtos/`, { params: Object.fromEntries(searchParams) })
            .then((res) => setProdutos(res.data))
            .catch(() => setErro(true))
            .finally(() => setCarregando(false))
    }

    useEffect(() => {
        buscarProdutos()
    }, [searchParams])

    function filtrar(event) {
        event.preventDefault()
        const filtros = {}
        if (tipo) filtros.tipo = tipo
        if (nome) filtros.nome = nome
        if (marca) filtros.marca = marca
        if (selo) filtros.selo = selo
        if (precoMax) filtros.preco_max = precoMax
        setSearchParams(filtros)
    }

    function limparFiltros() {
        setNome('')
        setMarca('')
        setSelo('')
        setPrecoMax('')
        setSearchParams(tipo ? { tipo: tipo } : {})
    }

    function resultados() {
        if (carregando) {
        return (
            <EstadoVazio
            icone="carregando"
            titulo="Buscando produtos…"
            texto="A primeira busca pode levar alguns segundos."
            />
        )
        }
        if (erro) {
        return (
            <EstadoVazio
            icone="erro"
            titulo="Não conseguimos carregar os produtos"
            texto="A loja de maquiagem não respondeu. Sua necessaire continua salva."
            textoBotao="Tentar de novo"
            aoClicar={buscarProdutos}
            />
        )
        }
        if (produtos.length === 0) {
        return (
            <EstadoVazio
            icone="busca"
            titulo="Nenhum produto com esses filtros"
            texto="Tente outra marca ou aumente o preço máximo."
            textoBotao="Limpar filtros"
            aoClicar={limparFiltros}
            />
        )
        }
        return (
        <div className="grade-produtos">
            {produtos.map((produto) => (
            <CartaoProduto
                key={`produto__${produto.id}`}
                id={produto.id}
                nome={produto.nome}
                imagem={produto.imagem}
                preco={produto.preco}
                cores={produto.cores}
            />
            ))}
        </div>
        )
    }


    return (
    <>
      <Breadcrumb itens={[{ nome: 'Início', link: '/' }, { nome: titulo }]} />
      <h1 className="produtos-titulo">{titulo}</h1>

      <form className="filtros" onSubmit={filtrar}>
        <label className="filtro">
          Nome
          <input
            type="text"
            placeholder="ex.: cloud paint"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
          />
        </label>
        <label className="filtro">
          Marca
          <select value={marca} onChange={(event) => setMarca(event.target.value)}>
            <option value="">Todas</option>
            {marcas.map((m) => (
              <option key={`marca__${m}`} value={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="filtro">
          Selo
          <select value={selo} onChange={(event) => setSelo(event.target.value)}>
            <option value="">Todos</option>
            {SELOS.map((s) => (
              <option key={`selo__${s.valor}`} value={s.valor}>{s.nome}</option>
            ))}
          </select>
        </label>
        <label className="filtro">
          Preço até (US$)
          <input
            type="number"
            min="0"
            placeholder="25"
            value={precoMax}
            onChange={(event) => setPrecoMax(event.target.value)}
          />
        </label>
        <button type="submit" className="filtros-botao">Filtrar</button>
        <button type="button" className="filtros-limpar" onClick={limparFiltros}>Limpar filtros</button>
      </form>

      {resultados()}
    </>
  )
}