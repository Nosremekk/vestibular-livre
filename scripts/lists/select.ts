// Adaptador sem Astro para reutilizar o seletor e as validações do catálogo.
import { readFileSync } from 'node:fs'
import dados from '../../data/catalogo.json' with { type: 'json' }
import projeto from '../../data/projeto.json' with { type: 'json' }
import { validar } from '../../src/lib/catalogo.ts'
import { montarBanco } from '../../src/lib/pratica.ts'
import { apresentar, filtrar, ordenar, predefinida, resumo, titulo, type Filtros } from '../../src/lib/listas.ts'

const banco = montarBanco(validar(dados))
const f: Filtros & { lista?: string, predefinidas?: boolean } = JSON.parse(readFileSync(0, 'utf8'))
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

const listas = f.predefinidas ? banco.listas.map(l => l.id) : [f.lista]
const saida = listas.map(id => {
  const lista = banco.listas.find(l => l.id === id)
  const itens = id ? predefinida(banco, id) : ordenar(filtrar(banco, f), f)
  if (!itens.length) throw Error('Nenhuma questão corresponde aos filtros')
  return {
    id, titulo: lista?.nome ?? titulo(banco, f), resumo: resumo(banco, itens), site: projeto.site,
    questoes: apresentar(banco, itens),
  }
})
console.log(JSON.stringify(saida))
