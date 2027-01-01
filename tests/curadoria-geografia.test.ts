import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import lote from '../research/enem/13b-candidatas-geografia.json' with { type: 'json' }
import decisoes from '../research/enem/13c-decisoes.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'

const temas = catalogo.topicos.filter(t => t.disciplina === 'geografia').map(t => t.id)

test('preserva a pesquisa externa e os 227 vínculos propostos para Geografia', () => {
  const bytes = readFileSync(new URL('../research/enem/13b-candidatas-geografia.json', import.meta.url))
  assert.equal(bytes.length, 330030)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    'f16b20c6ed48ce5064779bfa134a401916f505f0fa0b35e7915b7f11feadfdb7')
  assert.equal(lote.length, 213)
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, 213)
  assert.equal(new Set(lote.map(v => v.canal)).size, 89)
  const vinculos = lote.flatMap(v => v.associacoes)
  assert.equal(vinculos.length, 227)
  assert.deepEqual(new Set(vinculos.map(a => a.topico)), new Set(temas))
  assert.equal(new Set(vinculos.filter(a => a.prioridade === 'principal').map(a => a.topico)).size, 40)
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
    const pareceres = [...d.associacoes, ...d.adicionais]
    assert.ok(pareceres.every(a => a.motivo.trim() && ['aprovada', 'pendente', 'rejeitada'].includes(a.decisao)))
    const aceitas = pareceres.filter(a => a.decisao === 'aprovada')
    assert.equal(d.decisao, aceitas.length ? 'aprovada' :
      pareceres.some(a => a.decisao === 'pendente') ? 'pendente' : 'rejeitada')
    const aulas = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    // A 13C recusou estas três introduções por redundância no recorte geográfico.
    const retomada = ['Mt4i4IfVzCw', 'EmXY35V3IHs', 'S8GCKXv6GFA'].includes(v.youtubeId)
    assert.equal(aulas.length, aceitas.length || retomada ? 1 : 0)
    if (retomada) {
      assert.equal(d.decisao, 'rejeitada')
      assert.ok(aulas[0].id.startsWith('sociologia-video-'))
      assert.ok(aulas[0].associacoes.every(a => a.topico.startsWith('sociologia-') || (v.youtubeId === 'Mt4i4IfVzCw' && a.topico === 'artes-patrimonio')))
    }
    if (!aceitas.length) {
      assert.equal(d.material, null)
      continue
    }
    const [aula] = aulas
    assert.equal(aula.id, d.material)
    assert.equal(aula.tipo, 'videoaula')
    assert.equal(d.reutilizado, !aula.id.startsWith('geografia-video-'))
    assert.equal(aula.verificacao.reproducao, 'pendente')
    if (!d.reutilizado) {
      assert.equal(aula.verificacao.publicacao, 'documentada-externamente')
      assert.equal(aula.verificacao.data, v.dataPesquisa)
    }
    const novos = aula.associacoes.filter(a => a.topico.startsWith('geografia-') || a.topico === 'historia-cidade-industrial')
    assert.deepEqual(novos, aceitas.map(a => ({
      topico: a.topico, prioridade: 'prioridade' in a ? a.prioridade : undefined, justificativa: a.motivo,
      ...('capitulos' in a ? { capitulos: a.capitulos } : {}),
    })))
    if (v.youtubeId === 'jyf44-qo4p4') {
      assert.equal(novos.length, 2)
      for (const a of novos) {
        assert.deepEqual(a.capitulos, v.associacoes[0].capitulos)
        assert.equal(a.capitulos?.[0].inicioSegundos, 157)
      }
    }
  }
  assert.equal(decisoes.filter(d => d.reutilizado).length, 14)
  assert.deepEqual(['aprovada', 'rejeitada', 'pendente'].map(e => decisoes.filter(d => d.decisao === e).length),
    [162, 29, 22])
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
  assert.equal(videos.size, 166)
  assert.equal([...videos].filter(id => id.startsWith('geografia-video-')).length, 148)
  assert.equal(leituras.size, 13)
  assert.equal(principais, 70)
  assert.deepEqual(semVideo, ['geografia-exodo', 'geografia-regime'])
  assert.equal(pareceres.filter(p => p.suficiencia === 'prevista').length, 9)
  assert.equal(pareceres.filter(p => p.suficiencia === 'parcial').length, 72)
})
