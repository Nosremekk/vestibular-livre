import assert from 'node:assert/strict'
import test from 'node:test'
import complemento from '../research/enem/10c1-fontes.json' with { type: 'json' }
import pesquisa from '../research/enem/10b-fontes-externas.json' with { type: 'json' }
import { catalogo, linksDaAula, materiaisDoTopico } from '../src/lib/navegacao.ts'

const temas = catalogo.topicos.filter(t => t.disciplina === 'quimica').map(t => t.id)
const materiais = catalogo.materiais.filter(m => m.associacoes.some(a => temas.includes(a.topico)))
const videos = materiais.filter(m => m.tipo === 'videoaula')

test('reconcilia indicações externas, origens conferidas e pendências com o catálogo', () => {
  const ids = pesquisa.triagem.flatMap(t => t.videos)
  assert.deepEqual(new Set(pesquisa.triagem.map(t => t.topico)), new Set(temas))
  assert.equal(ids.length, 157)
  assert.equal(new Set(ids).size, 146)
  assert.deepEqual(new Set(pesquisa.videos.filter(v => v.pesquisaExterna).map(v => v.video)), new Set(ids))
  assert.equal(new Set(pesquisa.videos.map(v => v.video)).size, pesquisa.videos.length)
  const fontes = new Map(pesquisa.videos.map(v => [v.video, v]))
  assert.equal(new Set(complemento.videos.map(v => v.video)).size, 36)
  for (const v of complemento.videos) {
    assert.equal(v.anterior, fontes.get(v.video)?.decisao ?? 'nova')
    const aula = videos.find(m => m.endereco.endsWith('=' + v.video))
    if (!v.material) {
      assert.ok(['reserva', 'revisao'].includes(v.decisao))
      assert.equal(aula, undefined)
      continue
    }
    assert.equal(aula?.id, v.material)
    assert.equal(aula?.autor, v.autor)
    assert.equal(aula?.associacoes.find(a => a.topico === v.topico)?.prioridade, v.decisao)
    const entrada = { video: v.video, autor: v.autor, material: v.material, pesquisaExterna: true, decisao: 'incluido' }
    fontes.set(v.video, v.paginaConsultada ? { ...entrada, origem: v.paginaConsultada } : entrada)
  }
  const atuais = [...fontes.values()]
  assert.deepEqual(new Set(atuais.flatMap(v => v.material ? [v.material] : [])),
    new Set(videos.map(v => v.id)))
  for (const v of atuais) {
    assert.match(v.video, /^[\w-]{11}$/)
    const aula = catalogo.materiais.find(m => m.endereco === 'https://www.youtube.com/watch?v=' + v.video)
    if (v.decisao === 'pendente' || v.decisao === 'reserva') {
      assert.ok(v.motivo)
      assert.equal(aula, undefined)
      continue
    }
    assert.ok(aula)
    assert.equal(v.material, aula.id)
    assert.equal(v.autor, aula.autor)
    assert.equal(aula.verificacao.publicacao, v.origem ? 'confirmada' : 'documentada-externamente')
    assert.equal(aula.verificacao.reproducao, 'pendente')
    if (v.video === 'yBQpKprM8FA') assert.ok(v.origem?.startsWith('https://descomplica.com.br/blog/'))
    else if (v.origem) assert.match(v.origem, /^https:\/\/brasilescola\.uol\.com\.br\/videos\//)
  }
})

test('separa leituras do alcance e da suficiência dos vídeos', () => {
  assert.equal(videos.length, 132)
  assert.equal(videos.filter(m => m.verificacao.publicacao === 'confirmada').length, 53)
  assert.equal(videos.flatMap(m => m.associacoes).filter(a => temas.includes(a.topico)).length, 140)
  assert.equal(pesquisa.leituras.length, 20)
  for (const l of pesquisa.leituras) {
    const artigo = materiaisDoTopico(catalogo, l.topico).find(m => m.id === l.material)
    assert.equal(artigo?.tipo, 'artigo')
    assert.equal(artigo?.endereco, l.origem)
    assert.equal(artigo?.verificacao.reproducao, undefined)
  }
  const comVideo = new Set<string>()
  const principais = []
  for (const tema of temas) {
    const lista = materiaisDoTopico(catalogo, tema)
    assert.ok(lista.length)
    if (lista.some(m => m.tipo === 'videoaula')) comVideo.add(tema)
    if (lista[0].associacoes.some(a => a.topico === tema && a.prioridade === 'principal')) principais.push(tema)
  }
  const pareceres = catalogo.revisoesMateriais.filter(r => temas.includes(r.id))
  assert.deepEqual(new Set(pareceres.map(r => r.id)), comVideo)
  assert.equal(comVideo.size, 90)
  assert.equal(principais.length, 83)
  assert.equal(pareceres.filter(r => r.suficiencia === 'prevista').length, 24)
  assert.equal(pareceres.filter(r => r.suficiencia === 'parcial').length, 66)
  const ids = new Set(catalogo.topicos.filter(t => ['matematica', 'fisica'].includes(t.disciplina)).map(t => t.id))
  const anteriores = catalogo.materiais.filter(m => m.associacoes.some(a => ids.has(a.topico)))
  assert.equal(anteriores.filter(m => m.tipo === 'videoaula').length, 356)
  assert.equal(anteriores.filter(m => m.tipo === 'artigo').length, 10)
})

test('mantém um ID para Clapeyron e seleciona capítulos sem contaminar outros tópicos', () => {
  const destinos = (video: string, sufixo: string, segundos: number[]) => {
    const url = 'https://www.youtube.com/watch?v=' + video
    const [m] = videos.filter(v => v.endereco === url)
    assert.ok(m.associacoes.some(a => a.topico === 'quimica-' + sufixo))
    assert.deepEqual(linksDaAula(m, 'quimica-' + sufixo).map(l => l.endereco),
      segundos.length ? segundos.map(s => url + '&t=' + s + 's') : [url])
  }
  destinos('e_rgqEWu_pw', 'borracha', [1250, 1353, 1668])
  destinos('e_rgqEWu_pw', 'plasticos', [2090])
  const boaro = videos.find(m => m.id === 'fisica-boaro-clapeyron')!
  assert.deepEqual(boaro.associacoes.map(a => a.topico), ['fisica-gases', 'quimica-gases-ideais'])
  destinos('FRtMMJuUMGY', 'modelos', [874])
  destinos('FRtMMJuUMGY', 'modelos-eletricos', [1926, 2652])
  destinos('ydsWBNtbDSI', 'ph', [1150, 2106])
  destinos('ydsWBNtbDSI', 'equilibrio-acido', [1150])
  destinos('tfOR6rRlbwA', 'radioatividade', [])
  destinos('tfOR6rRlbwA', 'fissao', [4106])
})
