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

test('Roteiro de Artes tem rotas próprias e materiais associados', () => {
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
    assert.ok(materiaisDoTopico(catalogo, t.id).length)
  }
  assert.ok(montarBanco(catalogo).disciplinas.some(d => d.id === 'artes'))
})

import { filtrar } from '../src/lib/listas.ts'
import decisoes from '../research/enem/18c-decisoes.json' with { type: 'json' }
import aulas from '../research/enem/18b-candidatas-artes.json' with { type: 'json' }
import obras from '../research/enem/18b-obras-artes.json' with { type: 'json' }
import leituras from '../research/enem/18b-leituras-artes.json' with { type: 'json' }
import registros from '../research/enem/18b-audiovisuais-artes.json' with { type: 'json' }

test('Artes reconcilia as quatro pesquisas com cada associação pública', () => {
  const fontes = [...aulas, ...obras, ...leituras, ...registros]
  assert.equal(decisoes.length, fontes.length)
  const aceitos = new Set<string>()
  for (const [i, d] of decisoes.entries()) {
    const x = fontes[i]
    const url = new URL(x.urlOficial)
    if (['masp.org.br', 'www.labiennale.org'].includes(url.hostname)) url.search = ''
    assert.equal(d.url, url.href)
    assert.deepEqual(d.associacoes.map(a => a.topico), x.associacoes.map(a => a.topico))
    for (const a of d.associacoes) {
      assert.ok(a.motivo.trim())
      if (!['selecionada', 'reutilizada'].includes(a.decisao)) continue
      const m = catalogo.materiais.find(m => m.id === d.material)!
      assert.equal(m.endereco, d.url)
      assert.equal(m.associacoes.find(v => v.topico === a.topico)?.prioridade, a.prioridade)
      if (m.plataforma === 'YouTube') assert.equal(m.verificacao.reproducao, 'pendente')
      aceitos.add(m.id + '/' + a.topico)
    }
  }
  const reais = catalogo.materiais.flatMap(m => m.associacoes
    .filter(a => a.topico.startsWith('artes-')).map(a => m.id + '/' + a.topico))
  assert.equal(reais.length, 361)
  assert.deepEqual(new Set(reais), aceitos)
})

test('Artes preserva os focos de Português e distribui os 24 principais sem repetição', () => {
  const b = montarBanco(catalogo)
  const principais = filtrar(b, { disciplinas: ['artes'] })
  assert.equal(principais.length, 24)
  assert.equal(filtrar(b, { disciplinas: ['artes'], secundarios: true }).length, 26)
  assert.equal(filtrar(b, { disciplinas: ['artes', 'portugues', 'literatura'], secundarios: true }).length, 178)
  const listas = b.listas.filter(l => l.disciplina === 'artes')
  assert.deepEqual(listas.map(l => l.questoes.length), [8, 8, 8])
  assert.deepEqual(new Set(listas.flatMap(l => l.questoes)), new Set(principais.map(i => i.id)))
})
