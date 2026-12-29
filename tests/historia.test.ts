import assert from 'node:assert/strict'
import test from 'node:test'
import roteiro from '../research/enem/12a-topicos.json' with { type: 'json' }
import { validar, coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'

const matriz = 'enem-2026-matriz'
const area = 'ciencias-humanas'
const disciplina = exames.find(e => e.id === 'enem')!.disciplinas.find(d => d.id === 'historia')!
const objetos = catalogo.objetos.filter(o => o.area === area)
const programa = catalogo.cobertura.filter(c => c.origem === 'programa' && c.edicao === 'enem-2026'
  && disciplina.itens.some(t => t.id === c.topico))

test('o anexo de Humanas preserva os cinco grupos e os descritores por competência', () => {
  assert.deepEqual(coberturaDocumental(catalogo, matriz, 'historia'),
    { total: 48, mapeados: 43, percentual: 4300 / 48 })
  const grupos = new Set(objetos.map(o => o.grupo))
  assert.deepEqual([...grupos].map(g => objetos.filter(o => o.grupo === g).length), [8, 16, 11, 12, 1])
  const ch = catalogo.competencias.filter(c => c.area === area)
  assert.equal(ch.length, 6)
  for (const [i, c] of ch.entries()) {
    assert.equal(c.codigo, 'C' + (i + 1))
    assert.deepEqual(catalogo.habilidades.filter(h => h.competencia === c.id).map(h => h.codigo),
      Array.from({ length: 5 }, (_, n) => 'H' + (5 * i + n + 1)))
  }
  assert.equal(programa.length, 134)
  assert.equal(programa.flatMap(c => c.habilidades).length, 95)
  assert.equal(montarBanco(catalogo).disciplinas.some(d => d.id === 'historia'), false)
})

test('o roteiro de História segue a navegação e reproduz os vínculos e localizadores', () => {
  assert.equal(disciplina.url, '/enem/historia/')
  assert.equal(disciplina.grupos.length, 19)
  assert.equal(roteiro.length, 100)
  assert.equal(new Set(roteiro.map(r => r.nome)).size, roteiro.length)
  assert.deepEqual(roteiro.map(r => r.id), disciplina.itens.map(t => t.id))
  for (const [i, r] of roteiro.entries()) {
    const t = disciplina.itens[i]
    assert.equal(r.nome, t.nome)
    assert.equal(r.pai, t.pai)
    assert.deepEqual(r.requisitos, t.requisitos.map(p => p.topico))
    const eixo = catalogo.eixos.find(e => e.id === t.eixo)!
    assert.deepEqual(r.eixo, { nome: eixo.nome, id: eixo.id })
    assert.ok(r.objetos.length && r.escopo && r.conceitos.length && r.buscas.length && r.interdisciplinaridade.length)
    for (const uso of r.reutilizacao) assert.ok(catalogo.materiais.some(m => m.id === uso.material))
    assert.deepEqual(r.objetos, programa.filter(c => c.topico === r.id).map(c => {
      assert.ok(c.origem === 'programa')
      const { id, nome, grupo, fonte } = objetos.find(o => o.id === c.objeto)!
      return { id, nome, grupo, ...fonte, tratamento: c.tratamento }
    }))
  }
})

test('um objeto serve a dois recortes sem duplicar a unidade ou transferir cobertura', () => {
  const base = structuredClone(catalogo)
  base.disciplinas.push({ id: 'outra', nome: 'Teste', area })
  base.eixos.push({ id: 'outro', nome: 'Teste', disciplina: 'outra' })
  base.topicos.push({ id: 'outro', nome: 'Teste', disciplina: 'outra', eixo: 'outro', requisitos: [] })
  base.cobertura.push({ ...programa[0], id: 'outro', topico: 'outro' })
  assert.equal(coberturaDocumental(validar(base), matriz, 'outra').mapeados, 1)
  assert.deepEqual(coberturaDocumental(base, matriz), coberturaDocumental(catalogo, matriz))
  delete base.disciplinas.at(-1)!.area
  assert.throws(() => validar(base), /outra disciplina/)
})

test('rejeita escopo duplo e troca de descritor por outro com o mesmo código', () => {
  const base = structuredClone(catalogo)
  const o = base.objetos.find(o => o.area === area)!
  o.disciplina = 'historia'
  assert.throws(() => validar(base), /disciplina ou área/)
  delete o.disciplina
  const v = base.cobertura.find(c => c.id === programa[0].id)!
  v.habilidades[0].id = 'enem-2026-cn-h4'
  assert.throws(() => validar(base), /outra área/)
})
