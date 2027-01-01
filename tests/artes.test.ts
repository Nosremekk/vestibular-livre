import assert from 'node:assert/strict'
import test from 'node:test'
import area from '../research/enem/18a-area.json' with { type: 'json' }
import roteiro from '../research/enem/18a-topicos.json' with { type: 'json' }
import { catalogo, exames, materiaisDoTopico, rota } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'

test('Artes mapeia 14 unidades sem duplicar a área ou contar complementos', () => {
  const uniao = new Set<string>()
  const artes = new Set<string>()
  for (const c of catalogo.cobertura) {
    if (c.origem !== 'programa' || !c.objeto.startsWith('enem-2026-lc-')) continue
    uniao.add(c.objeto)
    if (c.topico.startsWith('artes-')) artes.add(c.objeto)
  }
  assert.equal(area.length, 40)
  assert.equal(uniao.size, 29)
  assert.equal(artes.size, 14)
  for (const u of area) {
    assert.equal(artes.has(u.objeto), ['C', 'S'].includes(u.pertinencia.artes))
    assert.equal(uniao.has(u.objeto), u.cobertura.length > 0)
  }
})

test('Roteiro de Artes tem rotas próprias e não habilita prática nem materiais', () => {
  const enem = exames.find(e => e.id === 'enem')!
  const itens = enem.disciplinas.find(d => d.id === 'artes')!.itens
  assert.equal(itens.length, 70)
  assert.equal(new Set(roteiro.map(t => t.slug)).size, itens.length)
  for (const [i, t] of itens.entries()) {
    const r = roteiro[i]
    assert.equal(rota(enem, t), '/enem/artes/' + r.slug + '/')
    assert.equal(t.id, r.id)
    assert.equal(t.objetivo, r.objetivo + '.')
    assert.equal(t.eixo, r.eixo.id)
    assert.deepEqual(t.requisitos.map(x => x.topico), r.requisitos)
    assert.ok(r.requisitos.every(id => itens.slice(0, i).some(x => x.id === id)))
    assert.deepEqual(materiaisDoTopico(catalogo, t.id), [])
  }
  assert.ok(!montarBanco(catalogo).disciplinas.some(d => d.id === 'artes'))
})
