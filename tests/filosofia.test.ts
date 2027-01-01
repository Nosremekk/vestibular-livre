import assert from 'node:assert/strict'
import test from 'node:test'
import { filtrar } from '../src/lib/listas.ts'
import roteiro from '../research/enem/14a-topicos.json' with { type: 'json' }
import fila from '../research/enem/14a-questoes.json' with { type: 'json' }
import { coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'

const disciplina = exames.find(e => e.id === 'enem')!.disciplinas.find(d => d.id === 'filosofia')!
const vinculos = catalogo.cobertura.filter(c => c.topico.startsWith('filosofia-') && c.edicao === 'enem-2026')

test('Filosofia reutiliza o anexo de Humanas sem converter complementos em programa', () => {
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'filosofia'),
    { total: 48, mapeados: 18, percentual: 37.5 })
  assert.equal(vinculos.filter(v => v.origem === 'complementar').length, 27)
  assert.equal(vinculos.filter(v => v.origem === 'programa' && v.tratamento === 'explicito').length, 5)
  const anteriores = new Set(catalogo.cobertura.flatMap(c =>
    c.origem === 'programa' && /^(historia|geografia)-/.test(c.topico) ? [c.objeto] : []))
  assert.equal(anteriores.size, 48)
  for (const v of vinculos) {
    if (v.origem === 'programa') assert.ok(anteriores.has(v.objeto))
    else assert.equal(v.origem, 'complementar')
  }
})

test('o roteiro 14A reproduz navegação, contexto, evidências e possibilidades de reuso', () => {
  assert.equal(disciplina.url, '/enem/filosofia/')
  assert.equal(disciplina.grupos.length, 11)
  assert.equal(roteiro.length, 53)
  assert.deepEqual(roteiro.map(r => r.id), disciplina.itens.map(t => t.id))
  assert.equal(new Set(roteiro.map(r => r.nome)).size, roteiro.length)
  for (const [i, r] of roteiro.entries()) {
    const t = disciplina.itens[i]
    assert.equal(r.nome, t.nome)
    assert.equal(r.pai, t.pai)
    assert.deepEqual(r.requisitos, t.requisitos.map(p => p.topico))
    assert.deepEqual({ ...r.eixo, disciplina: 'filosofia' }, catalogo.eixos.find(e => e.id === t.eixo))
    assert.ok(r.escopo && r.conceitos.length && r.ambiguidades && r.buscas.length && r.interdisciplinaridade.length)
    for (const uso of r.reutilizacao) assert.ok(uso.motivo && catalogo.materiais.some(m => m.id === uso.material && m.nome === uso.nome))
    const fontes = vinculos.filter(v => v.topico === r.id)
    assert.equal(fontes.length, 1)
    const [v] = fontes
    assert.deepEqual(r.habilidades, v.habilidades)
    if (v.origem === 'complementar') {
      assert.deepEqual(r.objetos, [])
      assert.deepEqual(r.complemento, { justificativa: v.justificativa, fonte: v.fonte })
    } else {
      assert.ok(v.origem === 'programa' && !r.complemento)
      const { id, nome, grupo, fonte } = catalogo.objetos.find(o => o.id === v.objeto)!
      assert.deepEqual(r.objetos, [{ id, nome, grupo, ...fonte, tratamento: v.tratamento,
        ...(v.justificativa && { justificativa: v.justificativa }) }])
    }
  }
})

test('preserva a fila preliminar e deduplica o recorte de Filosofia com História', () => {
  const banco = montarBanco(catalogo)
  const consultar = (disciplinas: string[], secundarios = true) =>
    filtrar(banco, { disciplinas, secundarios }).map(q => q.id)
  const ativos = new Set(consultar(banco.disciplinas.map(d => d.id).filter(id => id !== 'filosofia' && id !== 'sociologia' && id !== 'portugues' && id !== 'literatura' && id !== 'artes')))
  assert.equal(ativos.size, 577)
  const principais = consultar(['filosofia'], false)
  const todos = consultar(['filosofia'])
  assert.equal(principais.length, 36)
  assert.equal(todos.length, 39)
  assert.ok(todos.every(id => fila.some(q => q.id === id)))
  assert.equal(todos.filter(id => ativos.has(id)).length, 3)
  assert.deepEqual(new Set([...ativos, ...todos]), new Set(banco.questoes.filter(q => !q.topicos[0].startsWith('sociologia-') && !q.topicos[0].startsWith('portugues-') && !q.topicos[0].startsWith('literatura-') && !q.topicos[0].startsWith('artes-')).map(q => q.id)))
  const combinados = consultar(['historia', 'filosofia'])
  assert.equal(combinados.length, 112)
  assert.deepEqual(new Set(combinados), new Set([...consultar(['historia']), ...todos]))
  assert.equal(new Set(fila.map(q => q.id)).size, 47)
  assert.equal(fila.filter(q => q.disciplinas.length === 1).length, 37)
  assert.equal(fila.filter(q => ativos.has(q.id)).length, 3)
  for (const q of fila) {
    assert.ok(q.disciplinas.includes('filosofia') && q.revisaoFilosofia === 'pendente')
    assert.equal(ativos.has(q.id), q.disciplinas.includes('historia'))
    const g = catalogo.gabaritos.find(g => g.questao === q.id)!
    assert.ok(g.situacao === "valida")
    assert.equal(q.resposta, g.resposta)
    assert.deepEqual(q.fonteGabarito, g.fonte)
    assert.deepEqual(q.fonte, catalogo.questoes.find(i => i.id === q.id)!.fonte)
  }
})
