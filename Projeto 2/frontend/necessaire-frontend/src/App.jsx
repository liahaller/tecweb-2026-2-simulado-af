import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import axios from 'axios'
import { API } from './utilidades'
import Cabecalho from './components/Cabecalho'
import Inicio from './pages/Inicio'
import Produtos from './pages/Produtos'
import Produto from './pages/Produto'
import Necessaire from './pages/Necessaire'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  function atualizarContador() {
    axios
      .get(`${API}/necessaire/`)
      .then((res) => setContador(res.data.length))
  }

  useEffect(() => {
    atualizarContador()
  }, [])

  return (
    <BrowserRouter>
      <Cabecalho contador={contador} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produto/:id" element={<Produto aoAlterar={atualizarContador} />} />
          <Route path="/necessaire" element={<Necessaire aoAlterar={atualizarContador} />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
