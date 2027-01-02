import assert from 'node:assert/strict'
import test from 'node:test'
import { validar, coberturaDocumental } from '../src/lib/catalogo.ts'
import { catalogo, montarIndice } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'
import { filtrar } from '../src/lib/listas.ts'

test('Física cobre o anexo e usa os descritores compartilhados de Natureza', () => {
  const matriz = 'enem-2026-matriz'
  assert.deepEqual(coberturaDocumental(catalogo, matriz, 'fisica'), { total: 87, mapeados: 87, percentual: 100 })
  const cn = catalogo.competencias.filter(c => c.area === 'ciencias-da-natureza')
  assert.equal(cn.length, 8)
  let h = 1
  for (const [i, fim] of [4, 7, 12, 16, 19, 23, 27, 30].entries()) {
    assert.equal(cn[i].codigo, 'C' + (i + 1))
    const habilidades = catalogo.habilidades.filter(item => item.competencia === cn[i].id)
    assert.equal(habilidades.length, fim - h + 1)
    for (const item of habilidades) assert.equal(item.codigo, 'H' + h++)
  }
  const fisica = montarIndice(catalogo)[0].disciplinas.find(d => d.id === 'fisica')!
  assert.equal(fisica.grupos.length, 17)
  assert.equal(new Set(fisica.itens.map(t => t.id)).size, 83)
  assert.equal(fisica.itens.flatMap(t => t.requisitos).length, 20)
  assert.deepEqual(montarBanco(catalogo).disciplinas.map(d => d.id), ['matematica', 'fisica', 'quimica', 'biologia', 'historia', 'geografia', 'filosofia', 'sociologia', 'portugues', 'literatura', 'artes'])
})

test('eixos homônimos mantêm filtros independentes em uma questão interdisciplinar', () => {
  const base = structuredClone(catalogo)
  const q = base.questoes[0]
  assert.ok(q.classificacao.estado === 'classificada')
  q.classificacao.principal = 'grandezas-unidades'
  q.classificacao.secundarios = ['fisica-unidades']
  const banco = montarBanco(validar(base))
  const eixos = banco.eixos.filter(e => e.nome === 'Grandezas e medidas')
  assert.equal(eixos.length, 2)
  const f = { vestibulares: ['enem'], secundarios: true, eixos: eixos.map(e => e.id),
    disciplinas: ['matematica', 'fisica'], topicos: ['grandezas-unidades', 'fisica-unidades'] }
  assert.equal(filtrar(banco, f).filter(i => i.id === q.id).length, 1)
  const fis = { ...f, eixos: ['fisica-grandezas-e-medidas'] }
  assert.deepEqual(filtrar(banco, fis).filter(i => i.id === q.id).map(i => i.id), [q.id])
  assert.equal(filtrar(banco, { ...fis, secundarios: false }).filter(i => i.id === q.id).length, 0)
  assert.equal(filtrar(banco, { ...fis, disciplinas: ['matematica'] }).length, 0)
})

test('rejeita vínculos trocados e não ativa edição histórica com cobertura', () => {
  const base = structuredClone(catalogo)
  const antiga = base.edicoes.at(-1)!
  base.cobertura.unshift({ id: 'historico', edicao: antiga.id, topico: 'razoes',
    origem: 'complementar', habilidades: [], justificativa: 'Teste de seleção' })
  base.edicoes.reverse()
  assert.equal(montarIndice(validar(base))[0].edicao?.id, 'enem-2026')
  antiga.curricular = true
  assert.throws(() => validar(base), /edição curricular/)
  delete antiga.curricular
  base.topicos[0].eixo = 'fisica-grandezas-e-medidas'
  assert.throws(() => validar(base), /Eixo de outra disciplina/)
  base.topicos[0].eixo = catalogo.topicos[0].eixo
  base.objetos[0].disciplina = 'fisica'
  assert.throws(() => validar(base), /Objeto de outra disciplina/)
})
