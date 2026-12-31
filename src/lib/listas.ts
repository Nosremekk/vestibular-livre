import type { Banco } from './pratica.ts'

export interface Filtros {
  vestibulares?: string[]
  disciplinas?: string[]
  eixos?: string[]
  topicos?: string[]
  anos?: number[]
  idioma?: 'ingles' | 'espanhol'
  secundarios?: boolean
  quantidade?: number
  ordem?: 'cronologica' | 'aleatoria'
}

function temasDoFiltro(banco: Banco, f: Filtros) {
  return new Set(banco.topicos.filter(t =>
    (!f.disciplinas || f.disciplinas.includes(t.disciplina)) &&
    (!f.eixos || f.eixos.includes(t.eixo)) &&
    (!f.topicos || f.topicos.includes(t.id))
  ).map(t => t.id))
}

export function filtrar(banco: Banco, f: Filtros) {
  const temas = temasDoFiltro(banco, f)
  return banco.questoes.filter(q =>
    (!q.idioma || q.idioma === f.idioma) &&
    (!f.vestibulares || f.vestibulares.includes(q.vestibular)) &&
    (!f.anos || f.anos.includes(q.ano)) &&
    q.topicos.some((id, i) => (i === 0 || f.secundarios) && temas.has(id))
  )
}

type Itens = Banco['questoes']

export function ordenar(itens: Itens, f: Filtros, sorteio = Math.random) {
  const resultado = [...itens]
  if (f.ordem === 'aleatoria') {
    for (let i = resultado.length - 1; i > 0; i--) {
      const j = Math.floor(sorteio() * (i + 1))
      const atual = resultado[i]
      resultado[i] = resultado[j]
      resultado[j] = atual
    }
  } else {
    resultado.sort((a, b) => a.ano - b.ano || a.vestibular.localeCompare(b.vestibular, 'pt-BR')
      || a.numero - b.numero || a.id.localeCompare(b.id, 'pt-BR'))
  }
  return resultado.slice(0, f.quantidade)
}

export function predefinida(banco: Banco, id: string) {
  const lista = banco.listas.find(l => l.id === id)
  if (!lista) throw Error('Lista inexistente')
  const itens = new Map(banco.questoes.map(q => [q.id, q]))
  return lista.questoes.map(q => itens.get(q)!)
}

export function titulo(banco: Banco, f: Filtros) {
  if (f.topicos?.length === 1) return banco.topicos.find(t => t.id === f.topicos![0])!.nome
  if (f.eixos?.length === 1) return banco.eixos.find(e => e.id === f.eixos![0])!.nome
  const disciplinas = banco.disciplinas.filter(d => !f.disciplinas || f.disciplinas.includes(d.id))
  return disciplinas.length === 1 ? disciplinas[0].nome : 'Lista de exercícios'
}

export function apresentar(banco: Banco, itens: Itens, filtros: Filtros = {}) {
  const recorte = temasDoFiltro(banco, filtros)
  const documentos = new Map(banco.documentos.map(d => [d.id, d]))
  const temas = new Map(banco.topicos.map(t => [t.id, t.nome]))
  return itens.map(q => {
    const doc = documentos.get(q.prova)!
    const { dia, numero, cor } = doc.caderno
    return {
      id: q.id, nome: q.edicao + ' — Questão ' + q.numero, assunto: temas.get(q.topicos.find(id => recorte.has(id)) ?? q.topicos[0])!,
      caderno: dia + 'º dia · Caderno ' + numero + ' ' + cor,
      paginas: q.paginas, url: doc.url + '#page=' + q.paginas[0], sha256: doc.sha256,
      resposta: q.resposta, comentario: q.comentario,
      chave: documentos.get(q.gabarito)!.url + '#page=' + q.paginaGabarito,
    }
  })
}

export function resumo(banco: Banco, itens: Itens) {
  return banco.vestibulares.flatMap(v => {
    const anos = itens.filter(q => q.vestibular === v.id).map(q => q.ano)
    const unicos = [...new Set(anos)].sort()
    if (!unicos.length) return []
    const faixa = unicos.length > 2 && unicos.at(-1)! - unicos[0] === unicos.length - 1
    return [v.nome + ' ' + (faixa ? unicos[0] + '–' + unicos.at(-1) : unicos.join(', '))]
  }).join(' · ')
}
