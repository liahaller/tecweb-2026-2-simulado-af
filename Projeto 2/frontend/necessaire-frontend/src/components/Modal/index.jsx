import { useEffect, useState } from 'react'
import axios from 'axios'
import Estrelas from '../Estrelas'
import ImagemProduto from '../ImagemProduto'
import SeletorCor from '../SeletorCor'
import { API, STATUS } from '../../utilidades'
import './index.css'

// Com props.item o modal edita um item já salvo (tela 6).
// Sem ele, adiciona props.produto à necessaire (tela 4).
export default function Modal(props) {
  const item = props.item
  const marca = item ? item.marca : props.produto.marca
  const nome = item ? item.nome : props.produto.nome
  const imagem = item ? item.imagem : props.produto.imagem

  const [status, setStatus] = useState(item ? item.status : 'quero')
  const [cor, setCor] = useState(item ? { nome: item.cor_nome, hex: item.cor_hex } : props.cor)
  const [nota, setNota] = useState(item ? item.nota : null)
  const [comentario, setComentario] = useState(item ? item.comentario : '')
  const [cores, setCores] = useState(props.produto ? props.produto.cores : [])

  useEffect(() => {
    // Na tela 5 só temos o item salvo, então as cores vêm do produto na Makeup API
    if (!props.produto) {
      axios
        .get(`${API}/produtos/${item.produto_id}/`)
        .then((res) => setCores(res.data.cores))
        .catch((error) => console.log(error))
    }
  }, [])

  function salvar(event) {
    event.preventDefault()

    if (item) {
      const data = {
        status: status,
        cor_nome: cor.nome,
        cor_hex: cor.hex,
        nota: nota,
        comentario: comentario,
      }
      axios
        .patch(`${API}/necessaire/${item.id}/`, data)
        .then(() => props.aoAlterar(status))
        .catch((error) => console.log(error))
    } else {
      const data = {
        produto_id: props.produto.id,
        nome: props.produto.nome,
        marca: props.produto.marca,
        tipo: props.produto.tipo,
        imagem: props.produto.imagem,
        status: status,
        cor_nome: cor.nome,
        cor_hex: cor.hex,
      }
      axios
        .post(`${API}/necessaire/`, data)
        .then(() => props.aoAlterar(status))
        .catch((error) => console.log(error))
    }
  }

  function remover() {
    if (!window.confirm('Remover da necessaire?')) return

    axios
      .delete(`${API}/necessaire/${item.id}/`)
      .then(() => props.aoAlterar(item.status))
      .catch((error) => console.log(error))
  }

  return (
    <div className="modal-fundo" onClick={props.aoFechar}>
      {/* stopPropagation: clicar dentro do modal não pode fechar ele */}
      <form className="modal" onSubmit={salvar} onClick={(event) => event.stopPropagation()}>
        <div className="modal-topo">
          <h2 className="modal-titulo">{item ? 'Editar item' : 'Adicionar à necessaire'}</h2>
          <button type="button" className="modal-fechar" onClick={props.aoFechar} aria-label="Fechar">
            ✕
          </button>
        </div>

        <div className="modal-produto">
          <div className="modal-produto-imagem">
            <ImagemProduto imagem={imagem} nome={nome} cor={cor.hex} classeCirculo="modal-produto-circulo" />
          </div>
          <div>
            <p className="modal-produto-marca">{marca}</p>
            <p className="modal-produto-nome">{nome}</p>
          </div>
        </div>

        <p className="modal-rotulo">Status</p>
        <div className="modal-status">
          {STATUS.map((opcao) => (
            <button
              type="button"
              key={`status__${opcao.valor}`}
              className={opcao.valor === status ? 'modal-status-opcao modal-status-opcao-ativa' : 'modal-status-opcao'}
              onClick={() => setStatus(opcao.valor)}
            >
              {opcao.rotulo}
            </button>
          ))}
        </div>

        <SeletorCor cores={cores} selecionada={cor} aoSelecionar={setCor} />

        {item && (
          <>
            <p className="modal-rotulo">Nota</p>
            <Estrelas nota={nota} aoSelecionar={setNota} />

            <label className="modal-rotulo">
              Comentário
              <textarea
                className="modal-comentario"
                rows="3"
                placeholder="O que você achou?"
                value={comentario}
                onChange={(event) => setComentario(event.target.value)}
              />
            </label>
          </>
        )}

        <div className="modal-acoes">
          {item && (
            <button type="button" className="modal-remover" onClick={remover}>
              Remover
            </button>
          )}
          <button type="button" className="modal-cancelar" onClick={props.aoFechar}>
            Cancelar
          </button>
          <button type="submit" className="modal-salvar">
            {item ? 'Salvar alterações' : 'Salvar na necessaire'}
          </button>
        </div>
      </form>
    </div>
  )
}
