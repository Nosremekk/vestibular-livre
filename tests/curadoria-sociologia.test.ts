import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import lote from '../research/enem/15b-candidatas-sociologia.json' with { type: 'json' }
import decisoes from '../research/enem/15c-decisoes.json' with { type: 'json' }
import { catalogo } from '../src/lib/navegacao.ts'

test('preserva a pesquisa 15B e as referências dos 64 tópicos', () => {
  const hash = (arquivo: string) => createHash('sha256')
    .update(readFileSync(new URL('../research/enem/' + arquivo, import.meta.url))).digest('hex')
  assert.equal(hash('15b-candidatas-sociologia.json'), '3d76fd36d09187f5013c8d43461b49e82faee5ea4a99a29457e4f7a897d92fd5')
  assert.equal(hash('15b-cobertura.md'), '996393cc929afa95ddfc601f0d3b098c67c63c2f7776e21f9d3e4e58b95a994c')
  assert.equal(new Set(lote.map(v => v.youtubeId)).size, 152)
  assert.equal(lote.length, 152)
  const propostas = lote.flatMap(v => v.associacoes)
  assert.equal(propostas.length, 155)
  assert.equal(propostas.flatMap(a => a.capitulos).length, 25)
  assert.deepEqual(new Set(propostas.map(a => a.topico)),
    new Set(catalogo.topicos.filter(t => t.disciplina === 'sociologia').map(t => t.id)))
})

test('cada vínculo de Sociologia preserva o vídeo, o papel e os capítulos documentados', () => {
  const porId = new Map(decisoes.map(d => [d.youtubeId, d]))
  assert.equal(decisoes.length, lote.length)
  assert.equal(porId.size, lote.length)
  assert.deepEqual(['aprovada', 'pendente', 'rejeitada'].map(e => decisoes.filter(d => d.decisao === e).length),
    [132, 10, 10])
  assert.equal(decisoes.filter(d => d.reutilizado).length, 15)
  for (const v of lote) {
    const d = porId.get(v.youtubeId)!
    assert.equal(v.urlOficial, 'https://www.youtube.com/watch?v=' + v.youtubeId)
    assert.deepEqual(d.associacoes.map(a => a.topico), v.associacoes.map(a => a.topico))
    const ms = catalogo.materiais.filter(m => m.endereco === v.urlOficial)
    assert.equal(ms.length, d.material ? 1 : 0)
    const m = ms[0]
    assert.equal(m?.id ?? null, d.material)
    if (m) {
      assert.equal(m.verificacao.reproducao, 'pendente')
      assert.equal(m.verificacao.publicacao, 'documentada-externamente')
      assert.equal(m.id.startsWith('sociologia-video-'), !d.reutilizado)
      if (d.reutilizado) assert.equal(m.id, d.coincidencia)
    }
    for (const a of d.associacoes) {
      assert.ok(a.motivo.trim())
      const ativa = m?.associacoes.find(b => a.topico === b.topico)
      assert.equal(Boolean(ativa), a.decisao === 'aprovada')
      if (!ativa) continue
      assert.ok('prioridade' in a)
      assert.equal(ativa.prioridade, a.prioridade)
      assert.equal(ativa.justificativa, a.motivo)
      assert.deepEqual(ativa.capitulos ?? [], v.associacoes.find(b => b.topico === a.topico)!.capitulos)
    }
  }
  const vinculos = catalogo.materiais.flatMap(m => m.associacoes.filter(a => a.topico.startsWith('sociologia-')))
  assert.equal(vinculos.length, 135)
  assert.equal(vinculos.filter(a => a.prioridade === 'principal').length, 44)
  const revisoes = catalogo.revisoesMateriais.filter(r => r.id.startsWith('sociologia-'))
  assert.equal(revisoes.length, 64)
  assert.equal(revisoes.filter(r => r.suficiencia === 'prevista').length, 26)
  assert.equal(revisoes.filter(r => r.suficiencia === 'parcial').length, 38)
})
