import assert from 'node:assert/strict'
import test from 'node:test'
import dados from '../data/catalogo.json' with { type: 'json' }
import { validar, type Catalogo } from '../src/lib/catalogo.ts'

// Isole os testes negativos das referências do catálogo publicado.
const vazio: Catalogo = {
  vestibulares: dados.vestibulares, edicoes: [], disciplinas: [], topicos: [],
  competencias: [], habilidades: [], documentos: [], cobertura: [],
  materiais: [], questoes: [], gabaritos: [], listas: [],
}

test('aceita o catálogo e preserva o ENEM', () => {
  assert.ok(validar(dados).vestibulares.some(v => v.id === 'enem'))
})

test('recusa IDs duplicados', () => {
  const vestibulares = [...dados.vestibulares, ...dados.vestibulares]
  assert.throws(() => validar({ ...dados, vestibulares }), /duplicado/)
})

test('recusa edição sem vestibular cadastrado', () => {
  const edicoes = [{ id: 'teste', nome: 'Teste', vestibular: 'ausente' }]
  assert.throws(() => validar({ ...vazio, edicoes }), /inexistente/)
})

test('exige evidência oficial e justificativa editorial', () => {
  const item = { id: 'teste', nome: 'Teste' }
  const base = {
    ...vazio,
    edicoes: [{ ...item, vestibular: 'enem' }],
    disciplinas: [item],
    topicos: [{ ...item, disciplina: item.id, requisitos: [] }],
  }
  const registro = { id: item.id, topico: item.id, edicao: item.id, habilidades: [] }
  const conferir = (origem: string) => validar({ ...base, cobertura: [{ ...registro, origem }] })
  assert.throws(() => conferir('programa'), /sem fonte/)
  assert.throws(() => conferir('prova'), /sem fonte/)
  assert.throws(() => conferir('complementar'), /sem justificativa/)
})

function amostra(): Catalogo {
  return {
    ...vazio,
    disciplinas: [{ id: 'd', nome: 'D' }],
    topicos: ['a', 'b', 'c'].map(id => ({ id, nome: id, disciplina: 'd', requisitos: [] })),
    edicoes: ['v1', 'v2'].map(id => ({ id, nome: id, vestibular: 'enem' })),
    documentos: ['v1', 'v2'].map(id => ({
      id, nome: id, edicao: id, orgao: 'Teste', url: 'https://example.org/' + id,
    })),
    competencias: [{ id: 'c', nome: 'C', fonte: { documento: 'v1' } }],
    habilidades: [{ id: 'h', nome: 'H', competencia: 'c', fonte: { documento: 'v1' } }],
    cobertura: [{
      id: 'v1-a', edicao: 'v1', topico: 'a', origem: 'programa',
      habilidades: ['h'], fonte: { documento: 'v1' },
    }],
  }
}

test('verifica hierarquia e pré-requisitos de forma independente', () => {
  const base = amostra()
  const [a, b, c] = base.topicos
  b.pai = a.id
  c.pai = b.id
  a.requisitos = [b.id, c.id]
  b.requisitos = [c.id]
  assert.doesNotThrow(() => validar(base))
  a.pai = c.id
  assert.throws(() => validar(base), /Ciclo em pai/)
  delete a.pai
  c.requisitos = [a.id]
  assert.throws(() => validar(base), /Ciclo em requisitos/)
})

test('confere edição da competência e da habilidade na cobertura', () => {
  const base = amostra()
  base.habilidades[0].fonte.documento = 'v2'
  assert.throws(() => validar(base), /Competência de outra edição/)
  base.competencias[0].fonte.documento = 'v2'
  assert.throws(() => validar(base), /Habilidade de outra edição/)
})
