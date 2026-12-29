import assert from 'node:assert/strict'
import test from 'node:test'
import roteiro from '../research/enem/11a-topicos.json' with { type: 'json' }
import { coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'
import { filtrar } from '../src/lib/listas.ts'

const bio = exames.find(e => e.id === 'enem')!.disciplinas.find(d => d.id === 'biologia')!
const objetos = catalogo.objetos.filter(o => o.disciplina === 'biologia')
const programa = catalogo.cobertura.filter(v => v.origem === 'programa' && v.edicao === 'enem-2026'
  && bio.itens.some(t => t.id === v.topico))

test('Biologia preserva a segmentação do anexo 3.3 e os descritores compartilhados', () => {
  assert.deepEqual(coberturaDocumental(catalogo, 'enem-2026-matriz', 'biologia'),
    { total: 71, mapeados: 71, percentual: 100 })
  const grupos = new Set(objetos.map(o => o.grupo))
  assert.deepEqual([...grupos].map(g => objetos.filter(o => o.grupo === g).length), [15, 10, 11, 17, 7, 11])
  const cn = catalogo.competencias.filter(c => c.area === 'ciencias-da-natureza')
  const ids = new Set(catalogo.habilidades.filter(h => cn.some(c => c.id === h.competencia)).map(h => h.id))
  assert.equal(cn.length, 8)
  assert.equal(ids.size, 30)
  const links = programa.flatMap(v => v.habilidades)
  assert.equal(links.length, 30)
  assert.equal(new Set(links.map(v => v.id)).size, 19)
  assert.ok(links.every(h => ids.has(h.id) && h.natureza === 'interpretativa'))
})

test('o inventário de Biologia corresponde à navegação, às fontes e aos materiais a avaliar', () => {
  assert.equal(bio.url, '/enem/biologia/')
  assert.equal(bio.grupos.length, 24)
  assert.equal(bio.itens.length, 119)
  assert.equal(bio.itens.filter(t => t.pai).length, 21)
  assert.equal(bio.itens.flatMap(t => t.requisitos).length, 21)
  assert.deepEqual(roteiro.map(i => i.id), bio.itens.map(t => t.id))
  assert.equal(new Set(roteiro.map(i => i.nome)).size, roteiro.length)
  for (const i of roteiro) {
    const t = bio.itens.find(t => t.id === i.id)!
    assert.equal(i.nome, t.nome)
    assert.equal(i.pai, t.pai)
    assert.deepEqual(i.requisitos, t.requisitos.map(r => r.topico))
    const eixo = catalogo.eixos.find(e => e.id === t.eixo)!
    assert.deepEqual(i.eixo, { id: eixo.id, nome: eixo.nome })
    assert.ok(i.escopo.trim() && i.conceitos.length && i.buscas.length)
    assert.ok([...i.conceitos, ...i.buscas].every(s => s.trim()))
    assert.ok(i.objetos.length)
    assert.deepEqual(i.objetos, programa.filter(v => v.topico === i.id).map(v => {
      assert.ok(v.origem === 'programa')
      const { id, grupo, nome, fonte } = objetos.find(o => o.id === v.objeto)!
      return { id, grupo, nome, ...fonte, tratamento: v.tratamento }
    }))
    for (const uso of i.reutilizacao) {
      assert.ok(uso.motivo.trim() && catalogo.materiais.some(m => m.id === uso.material))
    }
  }
})

test('a prática distingue o foco global, a triagem histórica e os vínculos secundários', () => {
  const banco = montarBanco(catalogo)
  const f = { disciplinas: ['biologia'], secundarios: true }
  const todos = filtrar(banco, f)
  const principais = filtrar(banco, { disciplinas: ['biologia'] })
  assert.equal(principais.length, 71)
  assert.equal(todos.length, 75)
  assert.deepEqual(todos.filter(q => !principais.includes(q)).map(q => q.id).sort(), [
    'enem-2023-regular-dia2-azul-127', 'enem-2024-regular-dia2-azul-105',
    'enem-2024-regular-dia2-azul-113', 'enem-2026-regular-dia2-azul-102',
  ])
  const misto = filtrar(banco, { ...f, disciplinas: ['matematica', 'fisica', 'quimica', 'biologia'] })
  assert.equal(misto.length, 433)
  assert.equal(new Set(misto.map(q => q.id)).size, 433)
  const filtro = { anos: [2024], eixos: ['biologia-fisiologia'], topicos: ['biologia-digestao'] }
  assert.deepEqual(filtrar(banco, { ...f, ...filtro }).map(q => q.id), ['enem-2024-regular-dia2-azul-107'])
  assert.deepEqual(filtrar(banco, { ...filtro, disciplinas: ['quimica'], secundarios: true }), [])
  assert.ok(!todos.some(q => q.id === 'enem-2024-regular-dia2-azul-103'))
  assert.ok(filtrar(banco, { topicos: ['fisica-transferencia'] }).some(q => q.id === 'enem-2024-regular-dia2-azul-103'))
})

test('preserva as seis aulas compartilhadas com Química e as leituras da 11C', () => {
  const ids = new Set(bio.itens.map(t => t.id))
  const materiais = catalogo.materiais.filter(m => m.associacoes.some(a => ids.has(a.topico)))
  const videos = materiais.filter(m => m.tipo === 'videoaula')
  const compartilhados = videos.filter(m => m.associacoes.some(a => a.topico.startsWith('quimica-')))
  assert.equal(compartilhados.length, 6)
  assert.equal(videos.length, 192)
  const leituras = materiais.filter(m => m.tipo === 'artigo')
  assert.equal(leituras.length, 15)
  for (const id of ['saneamento', 'desenvolvimento', 'aconselhamento', 'socorros', 'imunizacao', 'infeccoes', 'humana']) {
    assert.ok(leituras.some(m => m.id === 'leitura-biologia-' + id
      && m.associacoes.some(a => a.topico === 'biologia-' + id)))
  }
  for (const m of compartilhados) {
    assert.equal(m.verificacao.reproducao, 'pendente')
    const [uso] = m.associacoes.filter(a => ids.has(a.topico))
    assert.ok(roteiro.find(t => t.id === uso.topico)?.reutilizacao.some(r => r.material === m.id))
  }
})
