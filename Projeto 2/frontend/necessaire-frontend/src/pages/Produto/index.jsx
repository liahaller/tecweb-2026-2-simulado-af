import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import axios from 'axios'
import Breadcrumb from '../../components/Breadcrumb'
import EstadoVazio from '../../components/EstadoVazio'
import ImagemProduto from '../../components/ImagemProduto'
import SeletorCor from '../../components/SeletorCor'
import Modal from '../../components/Modal'
import Avaliacoes from '../../components/Avaliacoes'
import { API, CATEGORIAS, STATUS, formatarPreco } from '../../utilidades'
import './index.css'

const SEM_COR = { nome: '', hex: '' }

export default function Produto(props) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [produto, setProduto] = useState(null)
  const [item, setItem] = useState(null)
  const [cor, setCor] = useState(SEM_COR)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)

  function carregarProduto() {
    setCarregando(true)
    setErro(false)
    axios
      .get(`${API}/produtos/${id}/`)
      .then((res) => {
        setProduto(res.data)
        setCor(res.data.cores.length > 0 ? res.data.cores[0] : SEM_COR)
      })
      .catch(() => setErro(true))
      .finally(() => setCarregando(false))

    // Verifica se o produto já está salvo na necessaire
    axios
      .get(`${API}/necessaire/`, { params: { produto_id: id } })
      .then((res) => setItem(res.data.length > 0 ? res.data[0] : null))
  }

  useEffect(() => {
    carregarProduto()
  }, [id])

  function aoSalvar(status) {
    props.aoAlterar()
    navigate(`/necessaire?status=${status}`)
  }

  if (carregando) {
    return (
      <EstadoVazio
        icone="carregando"
        titulo="Carregando produto…"
        texto="A primeira busca pode levar alguns segundos."
      />
    )
  }
  if (erro) {
    return (
      <EstadoVazio
        icone="erro"
        titulo="Não conseguimos carregar o produto"
        texto="A loja de maquiagem não respondeu. Sua necessaire continua salva."
        textoBotao="Tentar de novo"
        aoClicar={carregarProduto}
      />
    )
  }

  const categoria = CATEGORIAS.find((c) => c.tipo === produto.tipo)
  const nomeCategoria = categoria ? categoria.nome : produto.tipo
  const detalhes = [produto.marca, nomeCategoria, produto.categoria].filter((texto) => texto).join(' · ')
  const statusSalvo = item ? STATUS.find((s) => s.valor === item.status) : null

  return (
    <>
      <Breadcrumb
        itens={[
          { nome: 'Início', link: '/' },
          { nome: nomeCategoria, link: `/produtos?tipo=${produto.tipo}` },
          { nome: produto.nome },
        ]}
      />

      <div className="produto">
        <div className="produto-imagem">
          <ImagemProduto imagem={produto.imagem} nome={produto.nome} cor={cor.hex} classeCirculo="produto-circulo" />
        </div>

        <div className="produto-info">
          <p className="produto-detalhes">{detalhes}</p>
          <h1 className="produto-nome">{produto.nome}</h1>
          {produto.preco ? (
            <p className="produto-preco">{formatarPreco(produto.preco)}</p>
          ) : (
            <p className="produto-sem-preco">preço indisponível</p>
          )}
          <p className="produto-descricao">{produto.descricao}</p>

          <SeletorCor cores={produto.cores} selecionada={cor} aoSelecionar={setCor} />

          <div className="produto-acoes">
            <button type="button" className="produto-adicionar" onClick={() => setModalAberto(true)}>
              {item ? 'Editar na necessaire' : '+ Adicionar à necessaire'}
            </button>
            {produto.link && (
              <a href={produto.link} target="_blank" rel="noreferrer" className="produto-loja">
                Ver na loja
              </a>
            )}
          </div>

          {item && (
            <p className="produto-aviso">
              Já está na sua necessaire · <strong>{statusSalvo ? statusSalvo.rotulo : item.status}</strong>
            </p>
          )}
        </div>
      </div>

      <Avaliacoes produtoId={produto.id} />

      {modalAberto && (
        <Modal
          produto={produto}
          item={item}
          cor={cor}
          aoFechar={() => setModalAberto(false)}
          aoAlterar={aoSalvar}
        />
      )}
    </>
  )
}
