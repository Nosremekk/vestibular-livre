import assert from 'node:assert/strict'
import test from 'node:test'
import area from '../research/enem/16a-area.json' with { type: 'json' }
import roteiro from '../research/enem/16a-topicos.json' with { type: 'json' }
import { catalogo, exames, materiaisDoTopico } from '../src/lib/navegacao.ts'
import { coberturaDocumental } from '../src/lib/catalogo.ts'

test('Linguagens compartilha a matriz e integra Português, Literatura e Artes', () => {
  const comps = catalogo.competencias.filter(c => c.area === 'linguagens')
  assert.equal(comps.length, 9)
  assert.equal(catalogo.habilidades.filter(h => comps.some(c => c.id === h.competencia)).length, 30)
  assert.deepEqual(catalogo.disciplinas.filter(d => d.area === 'linguagens').map(d => d.id), ['portugues', 'literatura', 'artes'])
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

test('roteiro de leitura preserva ordem, vínculos e indicações', () => {
  const itens = exames.find(e => e.id === 'enem')!.topicos.filter(t => t.disciplina === 'portugues')
  assert.equal(itens.length, 76)
  assert.deepEqual(itens.map(t => t.id), roteiro.map(t => t.id))
  for (const [i, r] of roteiro.entries()) {
    const t = itens[i]
    assert.equal(t.nome, r.nome)
    assert.equal(t.pai, r.pai)
    assert.deepEqual(t.requisitos.map(p => p.topico), r.requisitos)
    assert.ok(materiaisDoTopico(catalogo, t.id).length)
    const v = catalogo.cobertura.find(c => c.topico === t.id)!
    assert.deepEqual(v.habilidades.map(h => h.id), r.habilidades.map(h => 'enem-2026-lc-' + h.toLowerCase()))
    assert.deepEqual(v.origem === 'programa' ? [v.objeto] : [], r.objetos)
  }
})

import { validar } from '../src/lib/catalogo.ts'
import { montarBanco } from '../src/lib/pratica.ts'
import { filtrar } from '../src/lib/listas.ts'
import pesquisa from '../research/enem/16b-candidatas-portugues.json' with { type: 'json' }
import extras from '../research/enem/16c-complementares.json' with { type: 'json' }
import decisoes from '../research/enem/16c-decisoes.json' with { type: 'json' }
import inventario from '../research/enem/16d-questoes.json' with { type: 'json' }

test('reconcilia pesquisa, prioridades, capítulos e reuso em Português', () => {
  const lote = [...pesquisa, ...extras]
  assert.equal(pesquisa.length, 234)
  assert.equal(pesquisa.flatMap(v => v.associacoes).length, 243)
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, lote.length)
  assert.equal(decisoes.length, lote.length)
  for (const v of lote) {
    const d = decisoes.find(x => x.youtubeId === v.youtubeId)!
    assert.deepEqual(d.associacoes.map(a => a.topico), v.associacoes.map(a => a.topico))
    assert.equal(v.urlOficial, 'https://www.youtube.com/watch?v=' + v.youtubeId)
    const aulas = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    // A seleção em outro recorte não altera a decisão da 16C.
    if (['a_aYxgtmUKQ', 'KuF5k0o8JQo', '6YKY4IfIVtc'].includes(v.youtubeId)) {
      assert.equal(d.material, undefined)
      assert.equal(aulas.length, 1)
      assert.ok(aulas[0].associacoes.every(a => a.topico.startsWith('literatura-')))
    } else {
      assert.equal(aulas.length, d.material ? 1 : 0)
    }
    for (const a of d.associacoes) {
      assert.ok(a.justificativa.trim())
      if (['rejeitada', 'pendente'].includes(a.decisao)) continue
      assert.equal(aulas[0].id, d.material)
      const alvo = aulas[0].associacoes.find(x => x.topico === a.topico)!
      assert.equal(alvo.prioridade, a.prioridade)
      assert.deepEqual(alvo.capitulos ?? [], v.associacoes.find(x => x.topico === a.topico)!.capitulos)
      if (d.decisao === 'reutilizada') assert.ok(aulas[0].associacoes.some(x => x.topico.startsWith('geografia-')))
    }
  }
  const copia = structuredClone(catalogo)
  copia.materiais.at(-1)!.endereco = copia.materiais.at(-2)!.endereco
  assert.throws(() => validar(copia), /duplicado/)
})

test('mantém as opções estrangeiras e seus gabaritos independentes', () => {
  const banco = montarBanco(catalogo)
  assert.equal(inventario.length, 250)
  assert.equal(catalogo.questoes.length, 925)
  assert.equal(filtrar(banco, { disciplinas: ['portugues'] }).length, 124)
  for (const i of inventario) {
    const q = catalogo.questoes.find(q => q.id === i.id)!
    const g = catalogo.gabaritos.find(g => g.questao === i.id)!
    assert.equal(q.idioma ?? null, i.idioma)
    assert.equal(q.numero, i.numero)
    assert.deepEqual(q.fonte, i.fonte)
    assert.ok(g.situacao === 'valida' && g.resposta === i.resposta)
    assert.equal(banco.questoes.some(x => x.id === i.id), i.estado === 'classificada' || i.disciplinas[0] === 'literatura' || i.disciplinas[0] === 'artes' || i.id === 'enem-2025-regular-dia1-azul-41')
  }
  const copia = structuredClone(catalogo)
  const ingles = copia.questoes.find(q => q.idioma === 'ingles')!
  ingles.idioma = 'espanhol'
  assert.throws(() => validar(copia), /Identidade/)
  delete ingles.idioma
  assert.throws(() => validar(copia), /Idioma/)
})

test('opção de língua mantém a parte comum e exclui a outra opção', () => {
  const banco = montarBanco(catalogo)
  const comum = banco.questoes.find(q => q.topicos[0].startsWith('portugues-'))!
  banco.questoes = [comum, ...(['ingles', 'espanhol'] as const).map(idioma =>
    ({ ...comum, id: idioma, numero: 1, idioma }))]
  assert.deepEqual(filtrar(banco, {}).map(q => q.id), [comum.id])
  for (const idioma of ['ingles', 'espanhol'] as const)
    assert.deepEqual(filtrar(banco, { idioma }).map(q => q.id), [comum.id, idioma])
})
