import assert from 'node:assert/strict'
import test from 'node:test'
import roteiro from '../research/enem/15a-topicos.json' with { type: 'json' }
import fila from '../research/enem/15a-questoes.json' with { type: 'json' }
import { coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames, materiaisDoTopico } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'

const enem = exames.find(e => e.id === 'enem')!
const disciplina = enem.disciplinas.find(d => d.id === 'sociologia')!
const vinculos = catalogo.cobertura.filter(c => c.topico.startsWith('sociologia-'))

test('Sociologia compartilha objetos com Humanas sem contar complementos no programa', () => {
  assert.equal(enem.disciplinas.length, 8)
  assert.equal(catalogo.objetos.length, 341)
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'sociologia'),
    { total: 48, mapeados: 27, percentual: 56.25 })
  const anteriores = new Set(catalogo.cobertura.flatMap(c =>
    c.origem === 'programa' && /^(historia|geografia|filosofia)-/.test(c.topico) ? [c.objeto] : []))
  assert.equal(anteriores.size, 48)
  assert.equal(vinculos.length, 64)
  assert.equal(vinculos.filter(v => v.origem === 'complementar').length, 20)
  assert.equal(vinculos.filter(v => v.origem === 'programa' && v.tratamento === 'explicito').length, 18)
  for (const v of vinculos) {
    if (v.origem === 'programa') {
      assert.ok(anteriores.has(v.objeto))
      assert.ok(v.habilidades.every(h => h.natureza === 'interpretativa' && h.id.startsWith('enem-2026-ch-')))
    } else {
      assert.equal(v.origem, 'complementar')
      assert.deepEqual(v.habilidades, [])
    }
  }
})

test('o inventário 15A segue a hierarquia e preserva as possibilidades de reuso fora da curadoria', () => {
  assert.equal(disciplina.url, '/enem/sociologia/')
  assert.equal(disciplina.grupos.length, 11)
  assert.equal(roteiro.length, 64)
  assert.deepEqual(roteiro.map(t => t.id), disciplina.itens.map(t => t.id))
  assert.equal(roteiro.filter(r => r.pai).length, 7)
  assert.equal(roteiro.flatMap(r => r.requisitos).length, 11)
  assert.equal(new Set(roteiro.flatMap(r => r.reutilizacao.map(u => u.material))).size, 23)
  for (const [i, r] of roteiro.entries()) {
    const t = disciplina.itens[i]
    assert.equal(r.nome, t.nome)
    assert.equal(r.pai, t.pai)
    assert.deepEqual(r.requisitos, t.requisitos.map(p => p.topico))
    assert.deepEqual({ ...r.eixo, disciplina: 'sociologia' }, catalogo.eixos.find(e => e.id === t.eixo))
    assert.ok(r.escopo && r.conceitos.length && r.ambiguidades && r.buscas.length && r.interdisciplinaridade.length)
    assert.deepEqual(materiaisDoTopico(catalogo, r.id), [])
    for (const uso of r.reutilizacao) {
      assert.ok(uso.motivo && catalogo.materiais.some(m => m.id === uso.material && m.nome === uso.nome))
    }
    const v = vinculos.find(v => v.topico === r.id)!
    assert.deepEqual(r.habilidades, v.habilidades)
    if (v.origem === 'programa') {
      const { id, nome, grupo, fonte } = catalogo.objetos.find(o => o.id === v.objeto)!
      assert.deepEqual(r.objetos, [{ id, nome, grupo, ...fonte, tratamento: v.tratamento,
        ...(v.justificativa && { justificativa: v.justificativa }) }])
      assert.equal(r.complemento, undefined)
    } else {
      assert.ok(v.origem === 'complementar')
      assert.deepEqual(r.objetos, [])
      assert.deepEqual(r.complemento, { justificativa: v.justificativa, fonte: v.fonte })
    }
  }
})

test('a fila de Sociologia não ativa a disciplina nos filtros nem desativa os itens compartilhados', () => {
  const banco = montarBanco(catalogo)
  assert.ok(!banco.disciplinas.some(d => d.id === 'sociologia'))
  const ids = new Set(banco.questoes.map(q => q.id))
  assert.equal(ids.size, 613)
  assert.equal(new Set(fila.map(q => q.id)).size, 59)
  assert.equal(fila.filter(q => q.elegivelGlobal).length, 25)
  for (const q of fila) {
    assert.equal(q.revisaoSociologia, 'pendente')
    assert.equal(q.elegivelGlobal, ids.has(q.id))
    assert.ok(q.disciplinas.includes('sociologia'))
    assert.equal(q.elegivelGlobal, Object.values(q.pareceresAnteriores).includes('classificada'))
  }
})
