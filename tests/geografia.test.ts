import assert from 'node:assert/strict'
import test from 'node:test'
import roteiro from '../research/enem/13a-topicos.json' with { type: 'json' }
import { coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { filtrar } from '../src/lib/listas.ts'
import { montarBanco } from '../src/lib/pratica.ts'

const disciplina = exames.find(e => e.id === 'enem')!.disciplinas.find(d => d.id === 'geografia')!
const programa = catalogo.cobertura.filter(c => c.origem === 'programa' && c.edicao === 'enem-2026')
const objetos = catalogo.objetos.filter(o => o.area === 'ciencias-humanas')

test('os dois recortes de Humanas cobrem a área sem duplicar objetos ou transferir vínculos', () => {
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'geografia'),
    { total: 48, mapeados: 36, percentual: 75 })
  const recorte = (nome: string) => new Set(programa.flatMap(c =>
    c.origem === 'programa' && c.topico.startsWith(nome + '-') ? [c.objeto] : []))
  const geo = recorte('geografia')
  const historia = recorte('historia')
  assert.deepEqual(new Set([...geo, ...historia]), new Set(objetos.map(o => o.id)))
  assert.deepEqual(new Set([...geo].filter(id => !historia.has(id))),
    new Set([8, 9, 10, 11, 12].map(n => 'enem-2026-ch-4-' + n)))
  assert.ok(objetos.every(o => o.revisao === 'mapeado' && !o.justificativa))
})

test('o roteiro de Geografia segue a navegação, os pré-requisitos e as evidências do catálogo', () => {
  assert.equal(disciplina.url, '/enem/geografia/')
  assert.equal(disciplina.grupos.length, 16)
  assert.equal(roteiro.length, 83)
  assert.equal(new Set(roteiro.map(r => r.nome)).size, roteiro.length)
  assert.deepEqual(roteiro.map(r => r.id), disciplina.itens.map(t => t.id))
  for (const [i, r] of roteiro.entries()) {
    const t = disciplina.itens[i]
    assert.equal(r.nome, t.nome)
    assert.equal(r.pai, t.pai)
    assert.deepEqual(r.requisitos, t.requisitos.map(p => p.topico))
    assert.deepEqual({ ...r.eixo, disciplina: 'geografia' }, catalogo.eixos.find(e => e.id === t.eixo))
    assert.ok(r.escopo && r.ambiguidades && r.possibilidade && r.interdisciplinaridade.length)
    assert.ok(r.conceitos.length && r.buscas.length && r.objetos.length)
    for (const uso of r.reutilizacao) assert.ok(catalogo.materiais.some(m => m.id === uso.material))
    assert.deepEqual(r.objetos, programa.filter(c => c.topico === t.id).map(c => {
      assert.ok(c.origem === 'programa')
      const { id, nome, grupo, fonte } = objetos.find(o => o.id === c.objeto)!
      return { id, nome, grupo, ...fonte, tratamento: c.tratamento }
    }))
  }
})

test('Geografia acrescenta 68 itens e compartilha dez com História sem duplicar a prática', () => {
  const banco = montarBanco(catalogo)
  const anteriores = banco.disciplinas.map(d => d.id).filter(id => id !== 'geografia' && id !== 'filosofia' && id !== 'sociologia' && id !== 'portugues' && id !== 'literatura' && id !== 'artes')
  assert.equal(filtrar(banco, { disciplinas: anteriores }).length, 509)
  const consultar = (disciplinas: string[], secundarios = true) =>
    filtrar(banco, { disciplinas, secundarios }).map(q => q.id)
  const principais = consultar(['geografia'], false)
  const geo = consultar(['geografia'])
  const hist = consultar(['historia'])
  assert.equal(principais.length, 68)
  assert.equal(geo.length, 78)
  assert.equal(geo.filter(id => hist.includes(id)).length, 10)
  assert.equal(consultar(['historia', 'geografia']).length, 144)
  assert.deepEqual(new Set(consultar(['historia', 'geografia'])), new Set([...hist, ...geo]))
  for (const id of ['enem-2025-regular-dia1-azul-54', 'enem-2026-regular-dia1-azul-85']) {
    assert.ok(!banco.questoes.some(q => q.id === id))
  }
})
