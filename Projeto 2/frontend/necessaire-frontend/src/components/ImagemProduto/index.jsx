import { useState } from 'react'
import './index.css'

export default function ImagemProduto(props) {
  const [erro, setErro] = useState(false)

  // Sem imagem, ou se ela não carregar, mostra a bolinha com a cor do produto
  if (!props.imagem || erro) {
    return <span className={props.classeCirculo} style={{ backgroundColor: props.cor || '#F3D3E0' }}></span>
  }

  return <img src={props.imagem} alt={props.nome} className="imagem-produto" onError={() => setErro(true)} />
}
