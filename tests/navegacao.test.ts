import test from 'node:test'
import assert from 'node:assert/strict'
import { catalogo, exames, montarIndice, rota } from '../src/lib/navegacao.ts'

test('a ordem de leitura contém os 61 tópicos em 14 eixos, com os filhos após o pai', () => {
  const exame = exames.find(e => e.id === 'enem')!
  const matematica = exame.disciplinas.find(d => d.id === 'matematica')!
  const ids = matematica.itens.map(t => t.id)
  assert.equal(matematica.grupos.length, 14)
  assert.equal(ids.length, 61)
  const previstos = catalogo.cobertura.filter(c => c.edicao === 'enem-2026').map(c => c.topico)
  assert.deepEqual(new Set(ids), new Set(previstos))
  for (const t of matematica.itens) {
    if (t.pai) assert.ok(ids.includes(t.pai) && ids.indexOf(t.pai) < ids.indexOf(t.id))
  }
})

test('isola edições e usa a mesma identidade de tópico em exames distintos', () => {
  const base = structuredClone(catalogo)
  const [original, outro] = base.vestibulares
  base.edicoes.push({ id: 'teste', nome: 'Teste', vestibular: outro.id })
  const topico = base.topicos.find(t => t.pai)!
  for (const id of ['a', 'b']) {
    base.cobertura.push({
      id, edicao: 'teste', topico: topico.id, origem: 'complementar',
      habilidades: [], justificativa: 'Teste de navegação',
    })
  }
  const [a, b, vazio] = montarIndice(base)
  assert.equal(a.id, original.id)
  assert.equal(b.disciplinas.length, 1)
  assert.deepEqual(b.disciplinas[0].itens, [topico])
  assert.notEqual(rota(a, topico), rota(b, topico))
  assert.equal(vazio.disciplinas.length, 0)
  assert.equal(vazio.edicao, undefined)
})
