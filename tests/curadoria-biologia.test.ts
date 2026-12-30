import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import lote from '../research/enem/11b-candidatas-biologia.json' with { type: 'json' }
import decisoes from '../research/enem/11c1-decisoes.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'

const temas = catalogo.topicos.filter(t => t.disciplina === 'biologia').map(t => t.id)

test('preserva o original 11B, URLs canônicas e a correspondência com os 119 tópicos', () => {
  const bytes = readFileSync(new URL('../research/enem/11b-candidatas-biologia.json', import.meta.url))
  assert.equal(bytes.length, 326029)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '75de6782eae9132cd4b4a7f8d1f9752a487d216f303d63a683fa8250184943c8')
  assert.equal(lote.length, 230)
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, lote.length)
  const vinculos = lote.flatMap(v => v.associacoes)
  assert.equal(vinculos.length, 234)
  assert.deepEqual(new Set(vinculos.map(a => a.topico)), new Set(temas))
  assert.equal(new Set(vinculos.filter(a => a.prioridade === 'principal').map(a => a.topico)).size, 95)
  assert.equal(lote.filter(v => v.professor).length, 145)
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
  const novos = catalogo.materiais.filter(m => m.id.startsWith('biologia-video-'))
  assert.equal(novos.length, 186)
  assert.deepEqual(new Set(novos.map(m => m.id)), new Set(decisoes.flatMap(d => d.material ? [d.material] : [])))
  for (const v of lote) {
    const d = porId.get(v.youtubeId)!
    assert.deepEqual(d.associacoes.map(a => a.topico), v.associacoes.map(a => a.topico))
    assert.ok(d.associacoes.every(a => a.motivo.trim() && ['aprovada', 'pendente', 'rejeitada'].includes(a.decisao)))
    const aceitas = d.associacoes.filter(a => a.decisao === 'aprovada')
    const aulas = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    assert.equal(aulas.length, aceitas.length ? 1 : 0)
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
    const adicionais = aula.associacoes.filter(a => a.topico.startsWith('geografia-'))
    assert.deepEqual(adicionais.map(a => a.topico), v.youtubeId === 'l0GxnBXQfiI' ? ['geografia-impactos'] : [])
    assert.deepEqual(aula.associacoes.filter(a => !adicionais.includes(a) && !a.topico.startsWith('filosofia-')), aceitas.map(a => ({
      topico: a.topico, prioridade: 'prioridade' in a ? a.prioridade : undefined, justificativa: a.motivo,
    })))
  }
})

test('distingue uma aula principal, vídeos parciais e leitura sem vídeo', () => {
  const leituras = []
  let principais = 0
  for (const id of temas) {
    const itens = materiaisDoTopico(catalogo, id)
    const videos = itens.filter(m => m.tipo === 'videoaula')
    const parecer = catalogo.revisoesMateriais.find(r => r.id === id)
    if (!videos.length) {
      assert.ok(itens.some(m => m.tipo === 'artigo'))
      assert.equal(parecer, undefined)
      leituras.push(id)
      continue
    }
    assert.ok(parecer && ['prevista', 'parcial'].includes(parecer.suficiencia))
    const escolha = videos.filter(m => m.associacoes.some(a => a.topico === id && a.prioridade === 'principal'))
    if (escolha.length) {
      assert.deepEqual(escolha, [videos[0]])
      principais++
    }
  }
  assert.equal(principais, 95)
  assert.deepEqual(leituras, ['biologia-procariontes', 'biologia-compatibilidade', 'biologia-distribuicao', 'biologia-socorros'])
})
