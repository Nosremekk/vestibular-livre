import assert from 'node:assert/strict'
import test from 'node:test'
import area from '../research/enem/17a-area.json' with { type: 'json' }
import roteiro from '../research/enem/17a-topicos.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'
import { coberturaDocumental } from '../src/lib/catalogo.ts'

test('Literatura acrescenta onze segmentos à união sem contar complementos', () => {
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'literatura'),
    { total: 40, mapeados: 23, percentual: 57.5 })
  const ids = (disciplina: string) => new Set(catalogo.cobertura.flatMap(c =>
    c.origem === 'programa' && c.topico.startsWith(disciplina + '-') ? [c.objeto] : []))
  const l = ids('literatura'), p = ids('portugues')
  assert.equal(new Set([...l, ...p]).size, 27)
  for (const u of area) {
    assert.equal(l.has(u.objeto), ['C', 'S'].includes(u.literatura))
    assert.equal(u.acrescenta, l.has(u.objeto) && !p.has(u.objeto))
  }
})

test('o roteiro segue a navegação e não antecipa a curadoria', () => {
  const ts = catalogo.topicos.filter(t => t.disciplina === 'literatura')
  assert.equal(ts.length, 81)
  for (const [i, t] of ts.entries()) {
    const r = roteiro[i]
    assert.equal(t.id, r.id)
    assert.equal(t.eixo, r.eixo.id)
    assert.equal(r.ordem, i + 1)
    assert.deepEqual(t.requisitos.map(p => p.topico), r.requisitos)
    assert.ok(r.requisitos.every(id => ts.slice(0,i).some(a => a.id === id)))
    assert.equal(materiaisDoTopico(catalogo, t.id).length, 0)
    const v = catalogo.cobertura.find(c => c.topico === t.id)!
    assert.deepEqual(v.habilidades.map(h => h.id.split('-').at(-1)!.toUpperCase()),r.habilidades)
    assert.equal(v.origem === 'programa' ? v.objeto : v.origem,
      r.tratamento === 'complementar' ? 'complementar' : r.objetos[0])
  }
})
