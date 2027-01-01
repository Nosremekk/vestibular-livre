import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { validar, type Catalogo } from '../src/lib/catalogo.ts'
import { catalogo, montarIndice } from '../src/lib/navegacao.ts'

function alterar(mudar: (dados: Catalogo) => void) {
  const base = structuredClone(catalogo)
  mudar(base)
  return validar(base)
}

// SHA-256 da coluna de Matemática conferida visualmente, de 136 a 180, com "-" para anulações.
const colunas = [
  [2026, 159, 'e7eb846b066d78893474fb6ceade0b1d53535c524e9585a67a18951295457183'],
  [2025, 174, '5d647ab2c5ed2fac63162836d53d929b92c0a9c167c39054feaa364cf1de2b3e'],
  [2024, null, '975025678faa2307afb2a04a8fbb676e897d14e527a38bae614a4b9763162ae4'],
  [2023, 164, '2c47bbfbd0554f006540a70675550d89c8a5997d7b2a126724f4575effb59705'],
  [2022, 157, '45073588129ca7d8fef69dfe2443dd69ff22a70e32f1b93a36753ec9fff3669f'],
] as const

for (const [ano, anulada, hash] of colunas) {
  test('preserva as páginas, a numeração e o gabarito azul de ' + ano, () => {
    const prefixo = 'enem-' + ano + '-regular-dia2-azul-'
    const questoes = catalogo.questoes.filter(q => q.id.startsWith(prefixo) && q.numero >= 136).sort((a, b) => a.numero - b.numero)
    assert.equal(questoes.length, 45)
    const respostas = new Map(catalogo.gabaritos.map(g => [g.questao, g]))
    const coluna = questoes.map((q, i) => {
      assert.equal(q.numero, 136 + i)
      assert.equal(q.fonte.documento, prefixo + 'prova')
      const [pagina] = q.fonte.paginas
      assert.ok(pagina >= (ano === 2022 ? 17 : 16) && pagina <= 31)
      if (i) assert.ok(pagina >= questoes[i - 1].fonte.paginas[0])
      const g = respostas.get(q.id)!
      assert.deepEqual(g.fonte, { documento: prefixo + 'gabarito', pagina: 1 })
      assert.equal(g.situacao === 'anulada', q.numero === anulada)
      return g.situacao === 'anulada' ? '-' : g.resposta
    })
    assert.equal(createHash('sha256').update(coluna.join('')).digest('hex'), hash)
  })
}

test('recusa IDs repetidos, número trocado, páginas inválidas e fontes ausentes', () => {
  assert.throws(() => alterar(b => b.questoes.push(b.questoes[0])), /ID duplicado/)
  assert.throws(() => alterar(b => { b.questoes[0].numero++ }), /Identidade/)
  assert.throws(() => alterar(b => { b.questoes[0].fonte.paginas = [16, 18] }), /Páginas/)
  assert.throws(() => alterar(b => { Reflect.deleteProperty(b.questoes[0], 'fonte') }), /fonte/)
  assert.throws(() => alterar(b => { b.questoes[0].fonte.documento = 'ausente' }), /inexistente/)
  assert.throws(() => alterar(b => { b.questoes[0].fonte = { documento: 'enem-2026-matriz', paginas: [1] } }), /incompatível/)
  assert.throws(() => alterar(b => { b.documentos.find(d => d.caderno)!.sha256 = undefined }), /hash/)
})

test('impede a mistura de edições, cadernos e tipos de documento', () => {
  assert.throws(() => alterar(b => { b.gabaritos[0].fonte.documento = b.gabaritos[45].fonte.documento }), /outra edição/)
  assert.throws(() => alterar(b => { b.gabaritos[0].fonte.documento = b.questoes[0].fonte.documento }), /incompatível/)
  for (const campo of [{ cor: 'amarelo' }, { numero: 5 }]) {
    assert.throws(() => alterar(b => {
      Object.assign(b.documentos.find(d => d.id === b.gabaritos[0].fonte.documento)!.caderno!, campo)
    }), /outro caderno/)
  }
  assert.throws(() => alterar(b => {
    b.documentos.push({ ...b.documentos.find(d => d.caderno)!, id: 'outra-prova' })
  }), /Caderno de referência duplicado/)
})

test('exige um registro de gabarito por questão e proíbe alternativa nas anuladas', () => {
  assert.throws(() => alterar(b => { b.gabaritos.pop() }), /sem gabarito/)
  assert.throws(() => alterar(b => { b.gabaritos[0].questao = 'ausente' }), /inexistente/)
  assert.throws(() => alterar(b => { b.gabaritos[0].questao = b.gabaritos[1].questao }), /duplicado/)
  assert.throws(() => alterar(b => { b.gabaritos[0].situacao = 'anulada' }), /resposta/)
  assert.throws(() => alterar(b => { Reflect.deleteProperty(b.gabaritos[0], 'resposta') }), /resposta/)
})

test('exige temas distintos e existentes ou pendência justificada sem vínculos', () => {
  const c = catalogo.questoes[0].classificacao
  assert.ok(c.estado === 'classificada')
  for (const campos of [{ principal: 'ausente' }, { secundarios: ['ausente'] }, { secundarios: [c.principal] }]) {
    assert.throws(() => alterar(b => { b.questoes[0].classificacao = { ...c, ...campos } }), /inexistente|duplicado/)
  }
  const pendente = { estado: 'pendente', justificativa: 'Rever a granularidade' } as const
  alterar(b => { b.questoes[0].classificacao = pendente })
  assert.throws(() => alterar(b => { b.questoes[0].classificacao = { ...pendente, justificativa: '' } }))
  assert.throws(() => alterar(b => { Object.assign(b.questoes[0].classificacao, pendente) }), /principal/)
})

test('as provas históricas não alteram a edição curricular nem as aulas', () => {
  const enem = montarIndice({ ...catalogo, edicoes: [...catalogo.edicoes].reverse() }).find(e => e.id === 'enem')!
  assert.equal(enem.edicao?.id, 'enem-2026')
  assert.equal(enem.topicos.filter(t => t.disciplina === 'matematica').length, 61)
  const matematica = new Set(enem.topicos.filter(t => t.disciplina === 'matematica').map(t => t.id))
  assert.equal(catalogo.materiais.filter(m => m.associacoes.some(a => matematica.has(a.topico))).length, 181)
  assert.equal(catalogo.revisoesMateriais.filter(r => matematica.has(r.id)).length, 61)
  const anteriores = catalogo.cobertura.filter(c => !/^(filosofia|sociologia|portugues|literatura|artes)-/.test(c.topico))
  assert.equal(anteriores.length, 683)
  assert.ok(anteriores.every(c => c.origem === 'programa' && c.edicao === 'enem-2026'))
  for (const c of catalogo.cobertura) {
    assert.equal(c.edicao, 'enem-2026')
    assert.notEqual(c.origem, 'prova')
    if (c.origem === 'complementar') {
      assert.match(c.topico, /^(filosofia|sociologia|portugues|literatura|artes)-/)
      assert.equal(c.fonte?.documento, 'enem-2026-matriz')
      if (c.topico.startsWith("artes-")) {
        assert.ok(["artes-sagrado", "artes-renascimento"].includes(c.topico))
        assert.equal(c.fonte.localizador, "PDF p. 14, Anexo 1, grupo 3, segmento 1")
        continue
      }
      if (c.topico.startsWith("literatura-")) {
        assert.match(c.fonte.localizador!, /^PDF p. 14, Anexo 1, grupo 4, segmento 4$/)
        continue
      }
      assert.ok(c.fonte?.localizador?.startsWith('PDF p. 1, eixo cognitivo '))
    }
  }
})
