import test from 'node:test'
import assert from 'node:assert/strict'
import { catalogo, exames, materiaisDoTopico, montarIndice, rota } from '../src/lib/navegacao.ts'

test('a ordem de leitura contém os 61 tópicos em 14 eixos, com os filhos após o pai', () => {
  const exame = exames.find(e => e.id === 'enem')!
  const matematica = exame.disciplinas.find(d => d.id === 'matematica')!
  const ids = matematica.itens.map(t => t.id)
  assert.equal(matematica.grupos.length, 14)
  assert.equal(ids.length, 61)
  const previstos = catalogo.cobertura.filter(c => c.edicao === 'enem-2026' && catalogo.topicos.some(t => t.id === c.topico && t.disciplina === 'matematica')).map(c => c.topico)
  assert.deepEqual(new Set(ids), new Set(previstos))
  for (const t of matematica.itens) {
    if (t.pai) assert.ok(ids.includes(t.pai) && ids.indexOf(t.pai) < ids.indexOf(t.id))
  }
})

test('isola edições e usa a mesma identidade de tópico em exames distintos', () => {
  const base = structuredClone(catalogo)
  const [original, outro] = base.vestibulares
  base.edicoes.push({ id: 'teste', nome: 'Teste', vestibular: outro.id, curricular: true })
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

test('ordena cada tópico pela prioridade do vínculo e mantém o estado vazio', () => {
  const base = structuredClone(catalogo)
  const [a, b, c] = base.materiais
  base.materiais = [a, b, c]
  const [x, y] = base.topicos.map(t => t.id)
  a.associacoes = [
    { topico: x, prioridade: 'complementar', justificativa: 'Teste de ordem' },
    { topico: y, prioridade: 'principal', justificativa: 'Teste de ordem' },
  ]
  b.associacoes = [
    { topico: x, prioridade: 'principal', justificativa: 'Teste de ordem' },
    { topico: y, prioridade: 'alternativa', justificativa: 'Teste de ordem' },
  ]
  c.associacoes = [{ topico: x, prioridade: 'alternativa', justificativa: 'Teste de ordem' }]
  assert.deepEqual(materiaisDoTopico(base, x), [b, c, a])
  assert.deepEqual(materiaisDoTopico(base, y), [a, b])
  assert.deepEqual(materiaisDoTopico({ ...base, materiais: [] }, x), [])
})

test('preserva as fontes de 04B e ordena resoluções depois das aulas do tópico', () => {
  const originais = catalogo.materiais.slice(0, 140)
  assert.equal(originais.filter(m => m.plataforma === 'Portal da OBMEP').length, 126)
  assert.equal(originais.filter(m => m.autor.startsWith('#EstudoEmCasa')).length, 14)
  const ordem = ['principal', 'alternativa', 'complementar', 'resolucao']
  for (const t of catalogo.topicos.filter(t => t.disciplina === 'matematica')) {
    const itens = materiaisDoTopico(catalogo, t.id)
    const posicoes = itens.map(m => ordem.indexOf(m.associacoes.find(a => a.topico === t.id)!.prioridade))
    assert.deepEqual(posicoes, [...posicoes].sort((a, b) => a - b))
    assert.ok(itens.some(m => originais.includes(m)))
  }
  assert.equal(materiaisDoTopico(catalogo, 'areas').at(-1)?.id, 'obmep-v602')
})
