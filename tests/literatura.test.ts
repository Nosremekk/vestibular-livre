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

test('o roteiro segue a navegação e tem aulas vinculadas', () => {
  const ts = catalogo.topicos.filter(t => t.disciplina === 'literatura')
  assert.equal(ts.length, 81)
  for (const [i, t] of ts.entries()) {
    const r = roteiro[i]
    assert.equal(t.id, r.id)
    assert.equal(t.eixo, r.eixo.id)
    assert.equal(r.ordem, i + 1)
    assert.deepEqual(t.requisitos.map(p => p.topico), r.requisitos)
    assert.ok(r.requisitos.every(id => ts.slice(0,i).some(a => a.id === id)))
    assert.ok(materiaisDoTopico(catalogo, t.id).length > 0)
    const v = catalogo.cobertura.find(c => c.topico === t.id)!
    assert.deepEqual(v.habilidades.map(h => h.id.split('-').at(-1)!.toUpperCase()),r.habilidades)
    assert.equal(v.origem === 'programa' ? v.objeto : v.origem,
      r.tratamento === 'complementar' ? 'complementar' : r.objetos[0])
  }
})

import videos from '../research/enem/17b-candidatas-literatura.json' with { type: 'json' }
import leituras from '../research/enem/17b-leituras-literatura.json' with { type: 'json' }
import decisoes from '../research/enem/17c-decisoes.json' with { type: 'json' }
import fila from '../research/enem/17d-questoes.json' with { type: 'json' }
import { montarBanco } from '../src/lib/pratica.ts'
import { filtrar, apresentar } from '../src/lib/listas.ts'

test('cada indicação literária possui decisão e vínculo apenas quando selecionada', () => {
  const fontes = [...videos, ...leituras]
  assert.equal(new Set(videos.map(v => v.youtubeId)).size, 260)
  assert.equal(new Set(decisoes.map(d => d.url)).size, 337)
  assert.equal(decisoes.length, fontes.length)
  for (const [i, f] of fontes.entries()) {
    const d = decisoes[i]
    assert.equal(d.url, f.urlOficial)
    const m = catalogo.materiais.find(m => m.endereco === d.url)
    assert.equal(m?.id, d.material)
    assert.equal(d.associacoes.length, f.associacoes.length)
    for (const [j, a] of d.associacoes.entries()) {
      const original = f.associacoes[j]
      assert.equal(a.topico, original.topico)
      assert.ok(a.motivo.trim())
      const vinculo = m?.associacoes.find(x => x.topico === a.topico)
      assert.equal(!!vinculo, ['selecionada', 'reutilizada'].includes(a.decisao))
      if (vinculo && 'capitulos' in original)
        assert.deepEqual(vinculo.capitulos ?? [], original.capitulos)
    }
  }
})

test('a seleção literária inclui o assunto correto e não repete questões de Português', () => {
  const b = montarBanco(catalogo)
  const f = { disciplinas: ['literatura'], secundarios: true }
  const itens = filtrar(b, f)
  assert.equal(filtrar(b, { ...f, secundarios: false }).length, 30)
  assert.equal(itens.length, 50)
  assert.equal(new Set(filtrar(b, { ...f, disciplinas: ['portugues','literatura'] }).map(x => x.id)).size, 154)
  const listas = b.listas.filter(l => l.disciplina === 'literatura')
  assert.equal(new Set(listas.flatMap(l => l.questoes)).size, 40)
  for (const x of apresentar(b, itens, f)) {
    const r = fila.find(q => q.id === x.id)!
    assert.equal(x.resposta, r.resposta)
    assert.equal(x.assunto, roteiro.find(t => t.id === r.topico)!.nome)
  }
})
