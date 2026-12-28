import assert from 'node:assert/strict'
import test from 'node:test'
import adicionais from '../research/enem/09b1-fontes.json' with { type: 'json' }
import iniciais from '../research/enem/09b-fontes.json' with { type: 'json' }
import consolidacao from '../research/enem/09d-fontes.json' with { type: 'json' }
import { validar } from '../src/lib/catalogo.ts'
import { catalogo, linksDaAula, materiaisDoTopico } from '../src/lib/navegacao.ts'

test('o inventário de Física identifica cada vídeo e sua origem documental', () => {
  const fontes = [...iniciais, ...adicionais, ...consolidacao]
  const ids = new Set(catalogo.topicos.filter(t => t.disciplina === 'fisica').map(t => t.id))
  const aulas = catalogo.materiais.filter(m => m.tipo === 'videoaula' && m.associacoes.some(a => ids.has(a.topico)))
  assert.equal(fontes.length, 175)
  assert.equal(new Set(fontes.map(f => f.video)).size, fontes.length)
  assert.deepEqual(new Set(fontes.map(f => f.material)), new Set(aulas.map(m => m.id)))
  for (const aula of aulas) {
    const fonte = fontes.find(f => f.material === aula.id)!
    assert.match(fonte.video, /^[\w-]{11}$/)
    assert.equal(aula.endereco, 'https://www.youtube.com/watch?v=' + fonte.video)
    if (aula.verificacao.publicacao === 'documentada-externamente') {
      assert.equal(fonte.origem, 'pesquisa-externa-' + aula.verificacao.data)
      continue
    }
    assert.match(fonte.origem, /^https:\/\/(www\.sbfisica\.org\.br|brasilescola\.uol\.com\.br|estudoemcasaapoia\.dge\.mec\.pt|portaldaobmep\.impa\.br|curriculomais\.educacao\.sp\.gov\.br|sedu\.es\.gov\.br)\//)
  }
  const cobertos = [...ids].filter(id => materiaisDoTopico(catalogo, id).some(m => m.tipo === 'videoaula'))
  assert.equal([...ids].filter(id => materiaisDoTopico(catalogo, id).some(m => m.tipo === 'artigo')).length, 12)
  assert.ok([...ids].every(id => materiaisDoTopico(catalogo, id).length))
  assert.equal(cobertos.length, 83)
  const revisados = catalogo.revisoesMateriais.filter(r => ids.has(r.id))
  assert.deepEqual(new Set(revisados.map(r => r.id)), new Set(cobertos))
})

test('um vídeo, 14 associações e 16 destinos sem alterar o endereço original', () => {
  const aula = catalogo.materiais.find(m => m.id === 'fisica-universo-revisao')!
  assert.equal(aula.associacoes.length, 14)
  const links = aula.associacoes.flatMap(a => linksDaAula(aula, a.topico))
  assert.equal(aula.endereco, 'https://www.youtube.com/watch?v=oqwFZCRApmA')
  assert.deepEqual(links.map(l => l.endereco), [
    289, 3374, 7086, 11438, 14459, 18549, 21694, 26370,
    30386, 32713, 35277, 37729, 40689, 43272, 45272, 47673,
  ].map(s => aula.endereco + '&t=' + s + 's'))
  assert.equal(links.at(-1)?.nome, 'Acústica e efeito Doppler (13:14:33)')
  const inicio = catalogo.materiais[0]
  assert.deepEqual(linksDaAula(inicio, inicio.associacoes[0].topico), [
    { nome: inicio.nome, endereco: inicio.endereco },
  ])
})

test('valida a procedência, o vídeo canônico e os intervalos da associação', () => {
  const base = structuredClone(catalogo)
  const aula = base.materiais.find(m => m.id === 'fisica-universo-revisao')!
  aula.verificacao.reproducao = 'confirmada'
  assert.throws(() => validar(base), /externa/)
  aula.verificacao.reproducao = 'pendente'
  aula.endereco += '&t=1s'
  assert.throws(() => validar(base), /canônico/)
  aula.endereco = 'https://example.org/aula'
  assert.throws(() => validar(base), /Capítulos/)
  aula.endereco = 'https://www.youtube.com/watch?v=oqwFZCRApmA'
  const caps = aula.associacoes.find(a => a.capitulos?.length === 2)!.capitulos!
  for (const valor of [-1, 0.5, caps[0].inicioSegundos - 1, caps[0].inicioSegundos]) {
    caps[1].inicioSegundos = valor
    assert.throws(() => validar(base))
  }
})
