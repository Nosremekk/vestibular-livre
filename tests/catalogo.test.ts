import assert from 'node:assert/strict'
import test from 'node:test'
import dados from '../data/catalogo.json' with { type: 'json' }
import { validar } from '../src/lib/catalogo.ts'

test('aceita o catálogo e preserva o ENEM', () => {
  assert.ok(validar(dados).vestibulares.some(v => v.id === 'enem'))
})

test('recusa IDs duplicados', () => {
  const vestibulares = [...dados.vestibulares, ...dados.vestibulares]
  assert.throws(() => validar({ ...dados, vestibulares }), /duplicado/)
})

test('recusa edição sem vestibular cadastrado', () => {
  const edicoes = [{ id: 'teste', nome: 'Teste', vestibular: 'ausente' }]
  assert.throws(() => validar({ ...dados, edicoes }), /inexistente/)
})

test('exige evidência oficial e justificativa editorial', () => {
  const item = { id: 'teste', nome: 'Teste' }
  const base = {
    ...dados,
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
