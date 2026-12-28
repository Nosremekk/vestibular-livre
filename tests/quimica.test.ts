import assert from 'node:assert/strict'
import test from 'node:test'
import inventario from '../research/enem/10a-topicos.json' with { type: 'json' }
import { coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'

const quimica = exames.find(e => e.id === 'enem')!.disciplinas.find(d => d.id === 'quimica')!
const objetos = catalogo.objetos.filter(o => o.disciplina === 'quimica')
const programa = catalogo.cobertura.filter(v => v.origem === 'programa' && v.edicao === 'enem-2026')

test('Química preserva os dez grupos do anexo e usa habilidades da área comum', () => {
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'quimica'),
    { total: 102, mapeados: 102, percentual: 100 })
  const grupos = new Set(objetos.map(o => o.grupo))
  assert.deepEqual([...grupos].map(g => objetos.filter(o => o.grupo === g).length),
    [13, 7, 17, 9, 15, 4, 6, 13, 10, 8])
  const cn = catalogo.competencias.filter(c => c.area === 'ciencias-da-natureza')
  const ids = new Set(catalogo.habilidades.filter(h => cn.some(c => c.id === h.competencia)).map(h => h.id))
  const associacoes = programa.filter(v => quimica.itens.some(t => t.id === v.topico)).flatMap(v => v.habilidades)
  assert.equal(associacoes.length, 25)
  assert.ok(associacoes.every(h => ids.has(h.id) && h.natureza === 'interpretativa'))
})

test('o roteiro externo corresponde aos tópicos, às fontes e aos requisitos do catálogo', () => {
  assert.equal(quimica.url, '/enem/quimica/')
  assert.equal(quimica.grupos.length, 19)
  assert.equal(quimica.itens.length, 92)
  assert.equal(quimica.itens.filter(t => t.pai).length, 20)
  assert.equal(quimica.itens.flatMap(t => t.requisitos).length, 40)
  assert.deepEqual(inventario.map(i => i.id), quimica.itens.map(t => t.id))
  assert.equal(new Set(inventario.map(i => i.nome)).size, 92)
  for (const i of inventario) {
    const t = quimica.itens.find(t => t.id === i.id)!
    assert.equal(i.nome, t.nome)
    assert.equal(i.pai, t.pai)
    assert.deepEqual(i.requisitos, t.requisitos.map(r => r.topico))
    const eixo = catalogo.eixos.find(e => e.id === t.eixo)!
    assert.deepEqual(i.eixo, { id: eixo.id, nome: eixo.nome })
    assert.ok(i.escopo.trim() && i.conceitos.length && i.buscas.length)
    assert.ok([...i.conceitos, ...i.buscas].every(s => s.trim()))
    const vinculos = programa.filter(v => v.topico === t.id)
    assert.ok(vinculos.length)
    assert.deepEqual(i.objetos, vinculos.map(v => {
      assert.ok(v.origem === 'programa')
      const { id, grupo, nome, fonte } = objetos.find(o => o.id === v.objeto)!
      return { id, grupo, nome, localizador: fonte.localizador }
    }))
  }
})

test('a expansão curricular não disponibiliza aulas ou questões sem associação', () => {
  const ids = new Set(quimica.itens.map(t => t.id))
  assert.ok(!catalogo.materiais.some(m => m.associacoes.some(a => ids.has(a.topico))))
  assert.equal(catalogo.materiais.filter(m => m.tipo === 'videoaula').length, 356)
  assert.equal(catalogo.materiais.filter(m => m.tipo === 'artigo').length, 10)
  const banco = montarBanco(catalogo)
  assert.equal(banco.questoes.length, 294)
  assert.ok(!banco.topicos.some(t => ids.has(t.id)))
  assert.ok(!banco.disciplinas.some(d => d.id === 'quimica'))
})
