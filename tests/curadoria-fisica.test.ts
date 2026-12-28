import assert from 'node:assert/strict'
import test from 'node:test'
import fontes from '../research/enem/09b-fontes.json' with { type: 'json' }
import { catalogo, materiaisDoTopico } from '../src/lib/navegacao.ts'

test('o inventário de Física identifica cada vídeo e sua origem institucional', () => {
  const ids = new Set(catalogo.topicos.filter(t => t.disciplina === 'fisica').map(t => t.id))
  const aulas = catalogo.materiais.filter(m => m.associacoes.some(a => ids.has(a.topico)))
  assert.equal(fontes.length, 103)
  assert.equal(new Set(fontes.map(f => f.video)).size, fontes.length)
  assert.deepEqual(new Set(fontes.map(f => f.material)), new Set(aulas.map(m => m.id)))
  for (const aula of aulas) {
    const fonte = fontes.find(f => f.material === aula.id)!
    assert.match(fonte.video, /^[\w-]{11}$/)
    assert.equal(aula.endereco, 'https://www.youtube.com/watch?v=' + fonte.video)
    assert.match(fonte.origem, /^https:\/\/(brasilescola\.uol\.com\.br|estudoemcasaapoia\.dge\.mec\.pt|sedu\.es\.gov\.br)\//)
  }
  const cobertos = [...ids].filter(id => materiaisDoTopico(catalogo, id).length)
  assert.equal(cobertos.length, 70)
  const revisados = catalogo.revisoesMateriais.filter(r => ids.has(r.id))
  assert.deepEqual(new Set(revisados.map(r => r.id)), new Set(cobertos))
})
