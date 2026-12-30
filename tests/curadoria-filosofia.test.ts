import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import lote from '../research/enem/14b-candidatas-filosofia.json' with { type: 'json' }
import decisoes from '../research/enem/14c-decisoes.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'

const temas = catalogo.topicos.filter(t => t.disciplina === 'filosofia').map(t => t.id)

test('preserva a pesquisa externa e os 176 vínculos propostos para Filosofia', () => {
  const bytes = readFileSync(new URL('../research/enem/14b-candidatas-filosofia.json', import.meta.url))
  assert.equal(bytes.length, 254544)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    'bc73d3b99632b9d8cf9751688b0be0afb75e15889411de0b6f9a87e69d40e1f8')
  assert.equal(lote.length, 174)
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, 174)
  assert.equal(new Set(lote.map(v => v.canal)).size, 96)
  const vinculos = lote.flatMap(v => v.associacoes)
  assert.equal(vinculos.length, 176)
  assert.deepEqual(new Set(vinculos.map(a => a.topico)), new Set(temas))
  assert.equal(new Set(vinculos.filter(a => a.prioridade === 'principal').map(a => a.topico)).size, 21)
})

test('reconcilia cada decisão com a publicação, o destino e o capítulo efetivamente usados', () => {
  const porId = new Map(decisoes.map(d => [d.youtubeId, d]))
  assert.equal(porId.size, lote.length)
  assert.equal(decisoes.length, lote.length)
  for (const v of lote) {
    assert.match(v.youtubeId, /^[\w-]{11}$/)
    assert.equal(v.urlOficial, 'https://www.youtube.com/watch?v=' + v.youtubeId)
    const d = porId.get(v.youtubeId)!
    assert.deepEqual(d.associacoes.map(a => a.topico), v.associacoes.map(a => a.topico))
    const pareceres = d.associacoes
    assert.ok(pareceres.every(a => a.motivo.trim() && ['aprovada', 'pendente', 'rejeitada'].includes(a.decisao)))
    const aceitas = pareceres.filter(a => a.decisao === 'aprovada')
    assert.equal(d.decisao, aceitas.length ? 'aprovada' :
      pareceres.some(a => a.decisao === 'pendente') ? 'pendente' : 'rejeitada')
    const aulas = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    assert.equal(aulas.length, aceitas.length || d.coincidencia ? 1 : 0)
    if (!aceitas.length) {
      assert.equal(d.material, null)
      assert.ok(!aulas.some(m => m.associacoes.some(a => temas.includes(a.topico))))
      continue
    }
    const [aula] = aulas
    assert.equal(aula.id, d.material)
    assert.equal(aula.tipo, 'videoaula')
    assert.equal(d.reutilizado, !aula.id.startsWith('filosofia-video-'))
    assert.equal(aula.verificacao.reproducao, 'pendente')
    if (!d.reutilizado) {
      assert.equal(aula.verificacao.publicacao, 'documentada-externamente')
      assert.equal(aula.verificacao.data, v.dataPesquisa)
    }
    const novos = aula.associacoes.filter(a => a.topico.startsWith('filosofia-'))
    assert.deepEqual(novos, aceitas.map(a => ({
      topico: a.topico, prioridade: 'prioridade' in a ? a.prioridade : undefined, justificativa: a.motivo,
    })))
    assert.ok(novos.every(a => !a.capitulos))
  }
  assert.equal(decisoes.filter(d => d.reutilizado).length, 4)
  assert.deepEqual(['aprovada', 'rejeitada', 'pendente'].map(e => decisoes.filter(d => d.decisao === e).length),
    [114, 33, 27])
})

test('separa presença de leitura, indicação principal e previsão de suficiência', () => {
  const videos = new Set<string>()
  const leituras = new Set<string>()
  const semVideo = []
  let principais = 0
  const pareceres = catalogo.revisoesMateriais.filter(p => temas.includes(p.id))
  for (const tema of temas) {
    const itens = materiaisDoTopico(catalogo, tema)
    assert.ok(itens.length)
    for (const m of itens) (m.tipo === 'videoaula' ? videos : leituras).add(m.id)
    const n = itens.filter(m => m.associacoes.some(a => a.topico === tema && a.prioridade === 'principal')).length
    assert.ok(n <= 1)
    principais += n
    const comVideo = itens.some(m => m.tipo === 'videoaula')
    if (!comVideo) semVideo.push(tema)
    assert.equal(pareceres.some(p => p.id === tema), comVideo)
  }
  assert.equal(videos.size, 118)
  assert.equal([...videos].filter(id => id.startsWith('filosofia-video-')).length, 110)
  assert.equal(leituras.size, 6)
  assert.equal(principais, 40)
  assert.deepEqual(semVideo, [])
  assert.equal(pareceres.filter(p => p.suficiencia === 'prevista').length, 9)
  assert.equal(pareceres.filter(p => p.suficiencia === 'parcial').length, 44)
})

test('oito aulas anteriores recebem somente o complemento interdisciplinar previsto', () => {
  const compartilhados = catalogo.materiais.filter(m => !m.id.includes('filosofia-'))
    .flatMap(m => m.associacoes.filter(a => temas.includes(a.topico)).map(a => {
      assert.equal(a.prioridade, 'complementar')
      assert.equal(m.tipo, 'videoaula')
      assert.ok(a.justificativa.trim())
      return [new URL(m.endereco).searchParams.get('v'), a.topico]
    }))
  assert.equal(compartilhados.length, 8)
  assert.deepEqual(Object.fromEntries(compartilhados), {
    g9Pmavlq1S0: 'filosofia-bioetica',
    ZYTmCNxgC5A: 'filosofia-polis',
    PBD06WZxIuY: 'filosofia-polis',
    '1IChUwbKsOg': 'filosofia-iluminismo',
    ppInSLfkRWo: 'filosofia-revolucoes',
    zdNuzFRIL0A: 'filosofia-direitos',
    UdcKVhu_ilk: 'filosofia-acoes',
    '9JOZK3jZz0A': 'filosofia-indigenas',
  })
})
