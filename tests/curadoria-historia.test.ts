import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import lote from '../research/enem/12b-candidatas-historia.json' with { type: 'json' }
import decisoes from '../research/enem/12c-decisoes.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'

const temas = catalogo.topicos.filter(t => t.disciplina === 'historia').map(t => t.id)

test('preserva o original 12B, URLs canônicas e a correspondência com os 100 tópicos', () => {
  const bytes = readFileSync(new URL('../research/enem/12b-candidatas-historia.json', import.meta.url))
  assert.equal(bytes.length, 293247)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '04f1afc3d8587629ea94a8774670422f48bbb6e3a1df1702d4fa3a042ae0cf65')
  assert.equal(lote.length, 222)
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, lote.length)
  const vinculos = lote.flatMap(v => v.associacoes)
  assert.equal(vinculos.length, 225)
  assert.deepEqual(new Set(vinculos.map(a => a.topico)), new Set(temas))
  assert.equal(new Set(vinculos.filter(a => a.prioridade === 'principal').map(a => a.topico)).size, 70)
  assert.equal(lote.filter(v => v.professor).length, 95)
  for (const v of lote) {
    assert.ok(v.canal.trim() && v.evidenciaDocumental.trim())
    assert.match(v.youtubeId, /^[\w-]{11}$/)
    assert.equal(v.urlOficial, 'https://www.youtube.com/watch?v=' + v.youtubeId)
  }
})

test('cada parecer reconcilia a candidata, todos os vínculos e uma única publicação', () => {
  const porId = new Map(decisoes.map(d => [d.youtubeId, d]))
  assert.equal(porId.size, lote.length)
  assert.equal(decisoes.length, lote.length)
  const novos = catalogo.materiais.filter(m => m.id.startsWith('historia-video-'))
  assert.equal(novos.length, 183)
  assert.deepEqual(new Set(novos.map(m => m.id)), new Set(decisoes.flatMap(d => d.material ? [d.material] : [])))
  for (const v of lote) {
    const d = porId.get(v.youtubeId)!
    assert.deepEqual(d.associacoes.map(a => a.topico), v.associacoes.map(a => a.topico))
    assert.ok(d.associacoes.every(a => a.motivo.trim() && ['aprovada', 'pendente', 'rejeitada'].includes(a.decisao)))
    const aceitas = d.associacoes.filter(a => a.decisao === 'aprovada')
    const aulas = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    // A pesquisa 13B trouxe outro recorte ou evidência para três IDs fora da seleção 12C.
    const retomada = ['gsxN0CNxIOk', 'j2btPAQEfA4', 'jyf44-qo4p4'].includes(v.youtubeId)
    // O caso cubano entra em Sociologia como comparação entre revoluções.
    const contexto = v.youtubeId === 'kFsnUy_hQFY'
    assert.equal(aulas.length, aceitas.length || retomada || contexto ? 1 : 0)
    if (contexto) {
      assert.equal(d.decisao, 'rejeitada')
      assert.deepEqual(aulas[0].associacoes.map(a => a.topico), ['sociologia-revolucoes'])
    }
    if (retomada) {
      assert.equal(aceitas.length, 0)
      assert.ok(aulas[0].id.startsWith('geografia-video-'))
    }
    if (!aceitas.length) {
      assert.equal(d.material, null)
      assert.equal(d.decisao, d.associacoes[0].decisao)
      continue
    }
    assert.equal(d.decisao, 'aprovada')
    const [aula] = aulas
    assert.equal(aula.id, d.material)
    assert.equal(aula.tipo, 'videoaula')
    assert.deepEqual(aula.verificacao, {
      data: v.dataPesquisa, metodo: 'referencia-externa',
      publicacao: 'documentada-externamente', reproducao: 'pendente',
    })
    const originais = aula.associacoes.filter(a =>
      !a.topico.startsWith('artes-') && !(v.youtubeId === 'Zg3kd6tlB20' && a.topico === 'literatura-semana') && !a.topico.startsWith('geografia-') && !a.topico.startsWith('filosofia-') && !a.topico.startsWith('sociologia-') && a.topico !== 'historia-cidade-industrial')
    assert.deepEqual(originais, aceitas.map(a => ({
      topico: a.topico, prioridade: 'prioridade' in a ? a.prioridade : undefined, justificativa: a.motivo,
    })))
  }
})

test('separa presença, prioridade e suficiência em História', () => {
  const comVideo = []
  const principais = []
  const previstos = []
  for (const id of temas) {
    const itens = materiaisDoTopico(catalogo, id)
    const videos = itens.filter(m => m.tipo === 'videoaula')
    const parecer = catalogo.revisoesMateriais.find(r => r.id === id)
    assert.ok(videos.length)
    if (id === 'historia-cidade-industrial') {
      assert.equal(videos.length, 3)
      assert.equal(parecer?.suficiencia, 'parcial')
    }
    comVideo.push(id)
    assert.ok(parecer && ['prevista', 'parcial'].includes(parecer.suficiencia))
    if (parecer.suficiencia === 'prevista') previstos.push(id)
    const aulas = videos.filter(m => m.associacoes.some(a => a.topico === id && a.prioridade === 'principal'))
    assert.ok(aulas.length <= 1)
    if (aulas.length) principais.push(id)
  }
  assert.equal(comVideo.length, 100)
  assert.equal(principais.length, 70)
  assert.equal(previstos.length, 3)
})
