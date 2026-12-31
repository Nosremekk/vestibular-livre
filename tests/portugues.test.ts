import assert from 'node:assert/strict'
import test from 'node:test'
import area from '../research/enem/16a-area.json' with { type: 'json' }
import roteiro from '../research/enem/16a-topicos.json' with { type: 'json' }
import { catalogo, exames, materiaisDoTopico } from '../src/lib/navegacao.ts'
import { coberturaDocumental } from '../src/lib/catalogo.ts'

test('Linguagens compartilha a matriz e publica somente Português', () => {
  const comps = catalogo.competencias.filter(c => c.area === 'linguagens')
  assert.equal(comps.length, 9)
  assert.equal(catalogo.habilidades.filter(h => comps.some(c => c.id === h.competencia)).length, 30)
  assert.deepEqual(catalogo.disciplinas.filter(d => d.area === 'linguagens').map(d => d.id), ['portugues'])
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'portugues'),
    { total: 40, mapeados: 16, percentual: 40 })
  const usados = catalogo.cobertura.flatMap(c =>
    c.topico.startsWith('portugues-') && c.origem === 'programa' ? [c.objeto] : [])
  assert.equal(area.unidades.length, 40)
  for (const u of area.unidades) {
    assert.equal(Object.keys(u.pertinencia).length, 7)
    assert.equal(usados.includes(u.objeto), ['C', 'S'].includes(u.pertinencia.portugues))
  }
})

test('roteiro de leitura preserva ordem, vínculos e estados vazios', () => {
  const itens = exames.find(e => e.id === 'enem')!.topicos.filter(t => t.disciplina === 'portugues')
  assert.equal(itens.length, 76)
  assert.deepEqual(itens.map(t => t.id), roteiro.map(t => t.id))
  for (const [i, r] of roteiro.entries()) {
    const t = itens[i]
    assert.equal(t.nome, r.nome)
    assert.equal(t.pai, r.pai)
    assert.deepEqual(t.requisitos.map(p => p.topico), r.requisitos)
    assert.deepEqual(materiaisDoTopico(catalogo, t.id), [])
    const v = catalogo.cobertura.find(c => c.topico === t.id)!
    assert.deepEqual(v.habilidades.map(h => h.id), r.habilidades.map(h => 'enem-2026-lc-' + h.toLowerCase()))
    assert.deepEqual(v.origem === 'programa' ? [v.objeto] : [], r.objetos)
  }
})
