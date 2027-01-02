import assert from 'node:assert/strict'
import test from 'node:test'
import { validar } from '../src/lib/catalogo.ts'
import { catalogo } from '../src/lib/navegacao.ts'
import { montarBanco } from '../src/lib/pratica.ts'
import { apresentar, filtrar, ordenar, predefinida, resumo } from '../src/lib/listas.ts'

const banco = montarBanco(catalogo)

test('restringe a prática às 820 questões válidas e classificadas', () => {
  assert.equal(banco.questoes.length, 820)
  assert.equal(new Set(banco.questoes.map(q => q.id)).size, 820)
  assert.deepEqual(banco.vestibulares.map(v => v.id), ['enem'])
  assert.deepEqual(banco.disciplinas.map(d => d.id), ['matematica', 'fisica', 'quimica', 'biologia', 'historia', 'geografia', 'filosofia', 'sociologia', 'portugues', 'literatura', 'artes'])
  assert.equal(filtrar(banco, { anos: [] }).length, 0)
  assert.equal(filtrar(banco, { vestibulares: ['unesp'] }).length, 0)
  const excluidas = catalogo.gabaritos.filter(g => g.situacao === 'anulada').map(g => g.questao)
  excluidas.push(...catalogo.questoes.filter(q => q.classificacao.estado === 'pendente').map(q => q.id))
  for (const id of excluidas) assert.ok(!banco.questoes.some(q => q.id === id))
})

test('cruza eixo, disciplina e assunto no mesmo vínculo e não repete questões', () => {
  const f = { anos: [2026], topicos: ['areas'], disciplinas: ['matematica'] }
  const id = 'enem-2026-regular-dia2-azul-136'
  assert.ok(!filtrar(banco, f).some(q => q.id === id))
  assert.ok(filtrar(banco, { ...f, secundarios: true }).some(q => q.id === id))
  assert.equal(filtrar(banco, { ...f, secundarios: true, eixos: ['matematica-probabilidade'] }).length, 0)
  const itens = filtrar(banco, { secundarios: true, topicos: ['areas', 'probabilidade'] })
  assert.equal(itens.filter(q => q.id === id).length, 1)
})

test('ordena, sorteia antes do limite e preserva respostas, páginas e fontes', () => {
  const itens = filtrar(banco, { anos: [2022, 2026], eixos: ['matematica-probabilidade', 'matematica-estatistica'] })
  const cronologica = ordenar(itens, {})
  assert.equal(cronologica[0].ano, 2022)
  assert.equal(cronologica.at(-1)!.ano, 2026)
  const sorteada = ordenar(cronologica, { ordem: 'aleatoria', quantidade: 5 }, () => 0)
  assert.equal(sorteada.length, 5)
  assert.equal(sorteada[0].id, cronologica[1].id)
  for (const item of apresentar(banco, sorteada)) {
    const g = catalogo.gabaritos.find(g => g.questao === item.id)!
    assert.ok(g.situacao === 'valida')
    assert.equal(g.resposta, item.resposta)
    assert.ok(item.url.endsWith('#page=' + item.paginas[0]))
    assert.ok(item.chave.endsWith('#page=1'))
  }
})

test('listas prontas respeitam a ordem editorial e rejeitam itens inválidos', () => {
  for (const l of banco.listas) assert.deepEqual(predefinida(banco, l.id).map(q => q.id), l.questoes)
  for (const id of [banco.listas[0].questoes[0], 'enem-2026-regular-dia2-azul-159', 'enem-2025-regular-dia2-azul-151']) {
    const copia = structuredClone(catalogo)
    copia.listas[0].questoes.push(id)
    assert.throws(() => validar(copia), /duplicado|indisponível/)
  }
})

test('combina vestibulares e disciplinas sem interpretar o formato dos IDs', () => {
  const copia = structuredClone(banco)
  const primeira = copia.questoes[0]
  copia.vestibulares.push({ id: 'outro', nome: 'Outro' })
  copia.disciplinas.push({ id: 'outra', nome: 'Outra' })
  copia.topicos.push({ id: 'tema', nome: 'Tema', eixo: 'Outro', disciplina: 'outra' })
  copia.questoes.push({ ...primeira, id: 'teste', vestibular: 'outro', topicos: ['tema'] })
  const itens = filtrar(copia, { vestibulares: ['enem', 'outro'], disciplinas: ['matematica', 'outra'] })
  assert.equal(itens.length, 221)
  assert.match(resumo(copia, itens), /ENEM .*Outro/)
  assert.equal(filtrar(copia, { disciplinas: ['outra'] }).length, 1)
})

test('só expõe comentários aprovados', () => {
  const copia = structuredClone(catalogo)
  const g = copia.gabaritos.find(g => g.situacao === 'valida' && g.resolucao)!
  assert.ok(g.situacao === 'valida' && g.resolucao)
  for (const estado of ['gerada', 'revisada', 'aprovada'] as const) {
    g.resolucao.estado = estado
    const q: typeof banco.questoes[number] = montarBanco(copia).questoes.find(item => item.id === g.questao)!
    assert.equal(q.comentario, estado === 'aprovada' ? g.resolucao.texto : undefined)
  }
})

test('exige ano da edição e URL de documento sem fragmento de página', () => {
  const copia = structuredClone(catalogo)
  const prova = copia.documentos.find(d => d.caderno?.tipo === 'prova')!
  const edicao = copia.edicoes.find(e => e.id === prova.edicao)!
  const ano = edicao.ano
  delete edicao.ano
  assert.throws(() => validar(copia), /ano da edição/)
  edicao.ano = ano
  prova.url += '#page=1'
  assert.throws(() => validar(copia), /Fonte ou hash/)
})

test('confere resposta e exige registros separados de revisão e aprovação', () => {
  const copia = structuredClone(catalogo)
  const g = copia.gabaritos.find(g => g.situacao === 'valida' && g.resolucao)!
  assert.ok(g.situacao === 'valida' && g.resolucao)
  const r = g.resolucao
  r.resposta = g.resposta === 'A' ? 'B' : 'A'
  assert.throws(() => validar(copia), /Resolução divergente/)
  r.resposta = g.resposta
  r.estado = 'aprovada'
  assert.throws(() => validar(copia), /revisão matemática/)
  r.revisaoMatematica = 'parecer-1'
  r.aprovacaoEditorial = 'parecer-1'
  assert.throws(() => validar(copia), /aprovação editorial/)
  r.aprovacaoEditorial = 'parecer-2'
  assert.equal(montarBanco(validar(copia)).questoes.find(q => q.id === g.questao)?.comentario, r.texto)
})

test('seleção de Natureza combina áreas, eixos, anos e vínculos sem duplicação', () => {
  const fisica = filtrar(banco, { disciplinas: ['fisica'] })
  const matematica = filtrar(banco, { disciplinas: ['matematica'] })
  assert.equal(fisica.length, 75)
  assert.equal(matematica.length, 220)
  const misto = filtrar(banco, { disciplinas: ['matematica', 'fisica'], secundarios: true })
  assert.deepEqual(new Set(misto), new Set([...matematica, ...fisica]))
  assert.equal(misto.length, 295)
  const restrito = filtrar(banco, {
    vestibulares: ['enem'], anos: [2025], disciplinas: ['fisica'],
    eixos: ['fisica-eletrodinamica'], topicos: ['fisica-joule', 'fisica-magnetico'], secundarios: true,
  })
  assert.deepEqual(restrito.map(i => i.id), ['enem-2025-regular-dia2-azul-122'])
  const quimica = filtrar(banco, { disciplinas: ['quimica'] })
  assert.equal(banco.listas.length, 52)
  const sociologia = filtrar(banco, { disciplinas: ['sociologia'], secundarios: true })
  const novasSoc = banco.listas.filter(l => l.disciplina === 'sociologia')
  assert.equal(novasSoc.length, 5)
  const anteriores = new Set(banco.listas.filter(l => !l.disciplina).flatMap(l => l.questoes))
  assert.equal(anteriores.size > 0, true)
  assert.equal(new Set(novasSoc.flatMap(l => l.questoes)).size, 40)
  assert.ok(novasSoc.every(l => l.questoes.every(q => !anteriores.has(q))))
  const filosofia = filtrar(banco, { disciplinas: ['filosofia'] })
  const filo = banco.listas.filter(l => l.id.startsWith('filosofia-'))
  assert.equal(filo.length, 4)
  assert.equal(new Set(filo.flatMap(l => l.questoes)).size, 32)
  const historia = filtrar(banco, { disciplinas: ['historia'] })
  const geografia = filtrar(banco, { disciplinas: ['geografia'] })
  const geo = banco.listas.filter(l => l.id.startsWith('geografia-'))
  assert.equal(geo.length, 5)
  assert.equal(new Set(geo.flatMap(l => l.questoes)).size, 40)
  const humanas = banco.listas.filter(l => l.id.startsWith('historia-'))
  assert.equal(humanas.length, 5)
  assert.equal(new Set(humanas.flatMap(l => l.questoes)).size, 40)
  const biologia = filtrar(banco, { disciplinas: ['biologia'] })
  const bio = banco.listas.filter(l => l.id.startsWith('biologia-'))
  assert.equal(bio.length, 5)
  assert.equal(new Set(bio.flatMap(l => l.questoes)).size, 40)
  const novas = banco.listas.filter(l => l.id.startsWith('quimica-'))
  assert.equal(novas.length, 4)
  assert.equal(new Set(novas.flatMap(l => l.questoes)).size, 32)
  for (const l of banco.listas) {
    assert.equal(l.questoes.length, 8)
    const base = l.disciplina === 'artes' ? filtrar(banco, { disciplinas: ['artes'] })
      : l.disciplina === 'literatura' ? filtrar(banco, { disciplinas: ['literatura'], secundarios: true })
      : l.disciplina === 'portugues' ? filtrar(banco, { disciplinas: ['portugues'] })
      : l.disciplina === 'sociologia' ? sociologia
      : l.id.startsWith('filosofia-') ? filosofia
      : l.id.startsWith('geografia-') ? geografia
      : l.id.startsWith('historia-') ? historia
      : l.id.startsWith('biologia-') ? biologia
      : l.id.startsWith('quimica-') ? quimica : l.id.startsWith('fisica-') ? fisica : matematica
    assert.ok(l.questoes.every(id => base.some(q => q.id === id)))
  }
})

test('mantém espalhamento em Física e usa apenas Química para as duas fontes de energia', () => {
  const itens = filtrar(banco, { anos: [2026], topicos: ['fisica-radiacao'], secundarios: true })
  assert.equal(itens.filter(q => q.id === 'enem-2026-regular-dia2-azul-132').length, 1)
  const energia = filtrar(banco, { topicos: ['quimica-energia-nuclear'] })
  assert.deepEqual(energia.map(q => q.id).sort(), [
    'enem-2023-regular-dia2-azul-93', 'enem-2026-regular-dia2-azul-106',
  ])
  assert.ok(!banco.questoes.some(q => q.id === 'enem-2026-regular-dia2-azul-134'))
})

test('combina os dois dias sem repetir vínculos e localiza o texto comum de Humanas', () => {
  const disciplinas = banco.disciplinas.map(d => d.id)
  const total = filtrar(banco, { disciplinas, secundarios: true })
  assert.equal(total.length, 820)
  assert.equal(new Set(total.map(q => q.id)).size, 820)
  const historia = filtrar(banco, { disciplinas: ['historia'] })
  assert.equal(historia.length, 76)
  assert.ok(historia.every(q => q.id.includes('-dia1-')))
  const recorte = filtrar(banco, {
    disciplinas: ['historia'], anos: [2026], secundarios: true,
    topicos: ['historia-fontes', 'historia-memoria'],
  })
  assert.equal(recorte.filter(q => q.id === 'enem-2026-regular-dia1-azul-49').length, 1)
})

test('o assunto acompanha o recorte sem trocar o principal ou a chave da questão', () => {
  const item = banco.questoes.find(q => q.id === 'enem-2026-regular-dia1-azul-50')!
  const [original] = apresentar(banco, [item])
  const [local] = apresentar(banco, [item], { disciplinas: ['sociologia'] })
  assert.equal(original.assunto, 'Fontes históricas e historiografia')
  assert.deepEqual(local, { ...original, assunto: 'Etnocentrismo e relativismo cultural' })
  assert.deepEqual(apresentar(banco, [item], { topicos: ['sociologia-relativismo'] }), [local])
  const copia = structuredClone(catalogo)
  copia.listas.find(l => l.disciplina === 'sociologia')!.disciplina = 'matematica'
  assert.throws(() => validar(copia), /fora da disciplina/)
})
