export const CATEGORIAS = [
  { tipo: 'lipstick', nome: 'Batom', cor: '#C2185B' },
  { tipo: 'blush', nome: 'Blush', cor: '#E89A7A' },
  { tipo: 'foundation', nome: 'Base', cor: '#E2C2A0' },
  { tipo: 'eyeshadow', nome: 'Sombra', cor: '#B5607A' },
  { tipo: 'eyeliner', nome: 'Delineador', cor: '#3E1F2B' },
  { tipo: 'mascara', nome: 'Máscara de cílios', cor: '#5C3540' },
  { tipo: 'bronzer', nome: 'Bronzer', cor: '#A0523D' },
  { tipo: 'nail_polish', nome: 'Esmalte', cor: '#F06292' },
]

export const SELOS = [
  { valor: 'vegan', nome: 'vegano' },
  { valor: 'cruelty free', nome: 'cruelty free' },
  { valor: 'organic', nome: 'orgânico' },
  { valor: 'gluten free', nome: 'sem glúten' },
]

export const STATUS = [
  { valor: 'tenho', rotulo: 'Tenho' },
  { valor: 'quero', rotulo: 'Quero' },
  { valor: 'acabou', rotulo: 'Acabou' },
]

export function formatarPreco(preco) {
  return `US$ ${preco.toFixed(2).replace('.', ',')}`
}

export const API = 'http://localhost:8000'

