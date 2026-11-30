import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import axios from 'axios'
import SeletorStatus from '../../components/SeletorStatus'
import CartaoNecessaire from '../../components/CartaoNecessaire'
import EstadoVazio from '../../components/EstadoVazio'
import Modal from '../../components/Modal'
import { API } from '../../utilidades'
import './index.css'

export default function Necessaire(props) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  // A tela 3 manda ?status=... depois de salvar, para abrir na aba certa
  const [status, setStatus] = useState(searchParams.get('status') || 'tenho')
  const [itens, setItens] = useState([])
  const [contagem, setContagem] = useState({ tenho: 0, quero: 0, acabou: 0 })
  const [itemEditado, setItemEditado] = useState(null)

  function carregarItens() {
    axios
      .get(`${API}/necessaire/`, { params: { status: status } })
      .then((res) => setItens(res.data))

    // Busca todos os itens só para mostrar quantos tem em cada aba
    axios.get(`${API}/necessaire/`).then((res) => {
      const novaContagem = { tenho: 0, quero: 0, acabou: 0 }
      res.data.forEach((item) => {
        novaContagem[item.status] += 1
      })
      setContagem(novaContagem)
    })
  }

  useEffect(() => {
    carregarItens()
  }, [status])

  function removerItem(id) {
    if (!window.confirm('Remover da necessaire?')) return

    axios.delete(`${API}/necessaire/${id}/`).then(() => {
      carregarItens()
      props.aoAlterar()
    })
  }

  function aoSalvar() {
    setItemEditado(null)
    carregarItens()
    props.aoAlterar()
  }

  const total = contagem.tenho + contagem.quero + contagem.acabou

  return (
    <>
      <h1 className="necessaire-titulo">Minha <em>necessaire</em></h1>
      <p className="necessaire-texto">Tudo o que você tem, quer e já acabou, num lugar só.</p>

      <SeletorStatus selecionado={status} aoSelecionar={setStatus} contagem={contagem} />

      {itens.length === 0 ? (
        <div className="necessaire-vazia">
          <EstadoVazio
            icone="sacola"
            titulo={total === 0 ? 'Sua necessaire está vazia' : 'Nada nesta aba ainda'}
            texto="Busque um produto e adicione o que você tem ou quer comprar."
            textoBotao="Buscar produtos"
            aoClicar={() => navigate('/')}
          />
        </div>
      ) : (
        <div className="grade-necessaire">
          {itens.map((item) => (
            <CartaoNecessaire
              key={`item__${item.id}`}
              produtoId={item.produto_id}
              nome={item.nome}
              imagem={item.imagem}
              corNome={item.cor_nome}
              corHex={item.cor_hex}
              nota={item.nota}
              comentario={item.comentario}
              aoEditar={() => setItemEditado(item)}
              aoRemover={() => removerItem(item.id)}
            />
          ))}
        </div>
      )}

      {itemEditado && (
        <Modal item={itemEditado} aoFechar={() => setItemEditado(null)} aoAlterar={aoSalvar} />
      )}
    </>
  )
}
