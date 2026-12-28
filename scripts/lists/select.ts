// Adaptador sem Astro para reutilizar o seletor e as validações do catálogo.
import { readFileSync } from 'node:fs'
import dados from '../../data/catalogo.json' with { type: 'json' }
import { site } from '../../src/lib/projeto.ts'
import { validar } from '../../src/lib/catalogo.ts'
import { montarBanco } from '../../src/lib/pratica.ts'
import { apresentar, filtrar, ordenar, predefinida, resumo, titulo, type Filtros } from '../../src/lib/listas.ts'

const banco = montarBanco(validar(dados))
const f: Filtros & { lista?: string, predefinidas?: boolean, agrupar?: "topicos" | "eixos" } = JSON.parse(readFileSync(0, 'utf8'))
const opcoes = {
  vestibulares: banco.vestibulares.map(v => v.id),
  disciplinas: banco.disciplinas.map(d => d.id),
  eixos: banco.topicos.map(t => t.eixo),
  topicos: banco.topicos.map(t => t.id),
}
for (const chave of Object.keys(opcoes) as (keyof typeof opcoes)[]) {
  for (const valor of f[chave] ?? []) {
    if (!opcoes[chave].includes(valor)) throw Error('Filtro indisponível em ' + chave + ': ' + valor)
  }
}

function porTema(campo: 'topicos' | 'eixos') {
  return [...new Set(opcoes[campo])].flatMap(valor => {
    const filtros = { ...f, [campo]: [valor] }
    const itens = ordenar(filtrar(banco, filtros), filtros)
    if (!itens.length) return []
    return [{ id: valor, titulo: titulo(banco, filtros), resumo: resumo(banco, itens),
      site, questoes: apresentar(banco, itens) }]
  })
}

const listas = f.predefinidas ? banco.listas.map(l => l.id) : [f.lista]
const saida = f.agrupar ? porTema(f.agrupar) : listas.map(id => {
  const lista = banco.listas.find(l => l.id === id)
  const itens = id ? predefinida(banco, id) : ordenar(filtrar(banco, f), f)
  if (!itens.length) throw Error('Nenhuma questão corresponde aos filtros')
  return {
    id, titulo: lista?.nome ?? titulo(banco, f), resumo: resumo(banco, itens), site,
    questoes: apresentar(banco, itens),
  }
})
console.log(JSON.stringify(saida))
