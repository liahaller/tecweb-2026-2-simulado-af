import { useEffect, useState } from 'react'
import axios from 'axios'
import Estrelas from '../Estrelas'
import { API } from '../../utilidades'
import './index.css'

// Avaliações que outras pessoas deixaram para o produto (fica na tela 3)
export default function Avaliacoes(props) {
  const [avaliacoes, setAvaliacoes] = useState([])
  const [autor, setAutor] = useState('')
  const [nota, setNota] = useState(null)
  const [comentario, setComentario] = useState('')
  const [erro, setErro] = useState('')

  function carregarAvaliacoes() {
    axios
      .get(`${API}/produtos/${props.produtoId}/avaliacoes/`)
      .then((res) => setAvaliacoes(res.data))
      .catch((error) => console.log(error))
  }

  useEffect(() => {
    carregarAvaliacoes()
  }, [props.produtoId])

  function enviar(event) {
    event.preventDefault()
    if (!autor.trim() || !nota) {
      setErro('Preencha seu nome e escolha uma nota.')
      return
    }

    const data = { autor: autor, nota: nota, comentario: comentario }
    axios
      .post(`${API}/produtos/${props.produtoId}/avaliacoes/`, data)
      .then(() => {
        setAutor('')
        setNota(null)
        setComentario('')
        setErro('')
        carregarAvaliacoes()
      })
      .catch(() => setErro('Não foi possível enviar sua avaliação. Tente de novo.'))
  }

  const soma = avaliacoes.reduce((total, avaliacao) => total + avaliacao.nota, 0)
  const media = avaliacoes.length > 0 ? soma / avaliacoes.length : 0

  return (
    <section className="avaliacoes">
      <div className="avaliacoes-topo">
        <h2 className="avaliacoes-titulo">Avaliações</h2>
        {avaliacoes.length > 0 && (
          <div className="avaliacoes-media">
            <Estrelas nota={Math.round(media)} />
            <span>
              {media.toFixed(1).replace('.', ',')} · {avaliacoes.length}{' '}
              {avaliacoes.length === 1 ? 'avaliação' : 'avaliações'}
            </span>
          </div>
        )}
      </div>

      <form className="avaliacoes-form" onSubmit={enviar}>
        <p className="avaliacoes-form-titulo">Já usou? Conte o que achou</p>
        <input
          type="text"
          className="avaliacoes-campo"
          placeholder="Seu nome"
          maxLength="100"
          value={autor}
          onChange={(event) => setAutor(event.target.value)}
        />
        <Estrelas nota={nota} aoSelecionar={setNota} />
        <textarea
          className="avaliacoes-campo"
          rows="3"
          placeholder="Comentário (opcional)"
          value={comentario}
          onChange={(event) => setComentario(event.target.value)}
        />
        {erro && <p className="avaliacoes-erro">{erro}</p>}
        <button type="submit" className="avaliacoes-enviar">Enviar avaliação</button>
      </form>

      {avaliacoes.length === 0 ? (
        <p className="avaliacoes-vazio">Ninguém avaliou este produto ainda. Seja a primeira pessoa!</p>
      ) : (
        <ul className="avaliacoes-lista">
          {avaliacoes.map((avaliacao) => (
            <li key={`avaliacao__${avaliacao.id}`} className="avaliacao">
              <div className="avaliacao-topo">
                <strong>{avaliacao.autor}</strong>
                <span className="avaliacao-data">
                  {new Date(avaliacao.criada_em).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <Estrelas nota={avaliacao.nota} />
              {avaliacao.comentario && <p className="avaliacao-comentario">{avaliacao.comentario}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
