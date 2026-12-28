import assert from 'node:assert/strict'
import test from 'node:test'
import dados from '../data/catalogo.json' with { type: 'json' }
import { coberturaDocumental, validar, type Catalogo } from '../src/lib/catalogo.ts'

const matriz = 'enem-2026-matriz'
const edicao = 'enem-2026'
const catalogo = validar(dados)

function alterar(mudar: (base: Catalogo) => void) {
  const base = structuredClone(catalogo)
  mudar(base)
  return validar(base)
}

function outraEdicao(base: Catalogo) {
  base.edicoes.push({ id: 'outra', nome: 'Teste', vestibular: 'enem' })
  base.documentos.push({ ...base.documentos[0], id: 'outra-matriz', edicao: 'outra' })
}

test('mantém os nove vínculos de 02A, inclusive as associações e os requisitos', () => {
  const originais: [string, number?, string?][] = [
    ['operacoes-em-conjuntos-numericos', 1], ['razoes'], ['proporcoes', undefined, 'razoes'],
    ['porcentagem', undefined, 'razoes'], ['juros', undefined, 'porcentagem'],
    ['dependencia-entre-grandezas', 15], ['proporcionalidade-direta', 16, 'proporcoes'],
    ['proporcionalidade-inversa', 16, 'proporcoes'], ['principios-de-contagem', 2],
  ]
  for (const [id, h, requisito] of originais) {
    const topico = catalogo.topicos.find(t => t.id === id)!
    const c = catalogo.cobertura.find(c => c.id === edicao + '-' + id)!
    assert.ok(c.origem === 'programa')
    const objeto = catalogo.objetos.find(o => o.id === c.objeto)!
    assert.equal(objeto.fonte.documento, matriz)
    assert.equal(objeto.grupo, 'Conhecimentos numéricos')
    assert.equal(c.topico, id)
    assert.equal(c.edicao, edicao)
    assert.equal(topico.disciplina, 'matematica')
    assert.deepEqual(topico.requisitos.map(r => r.topico), requisito ? [requisito] : [])
    if (h === 16) assert.equal(topico.pai, 'dependencia-entre-grandezas')
    assert.deepEqual(c.habilidades.map(a => a.id), h ? [edicao + '-mat-h' + h] : [])
  }
})

test('confere os códigos e a distribuição oficial das habilidades nas páginas 5 a 7', () => {
  const competencias = catalogo.competencias.filter(c => c.id.startsWith('enem-2026-mat-'))
  const habilidades = catalogo.habilidades.filter(h => h.id.startsWith('enem-2026-mat-'))
  assert.equal(competencias.length, 7)
  assert.equal(habilidades.length, 30)
  let numero = 1
  for (const [i, fim] of [5, 9, 14, 18, 23, 26, 30].entries()) {
    const c = competencias.find(c => c.codigo === 'C' + (i + 1))!
    const pagina = i < 3 ? 5 : i < 6 ? 6 : 7
    assert.equal(c.id, 'enem-2026-mat-c' + (i + 1))
    assert.equal(c.fonte.documento, matriz)
    assert.equal(c.fonte.localizador, 'PDF p. ' + pagina + ', Matemática e suas Tecnologias, competência de área ' + (i + 1))
    for (; numero <= fim; numero++) {
      const h = habilidades.find(h => h.codigo === 'H' + numero)!
      assert.equal(h.id, 'enem-2026-mat-h' + numero)
      assert.equal(h.competencia, c.id)
      assert.equal(h.fonte.documento, matriz)
      assert.equal(h.fonte.localizador, c.fonte.localizador + ', ' + h.codigo)
    }
  }
})

test('a cobertura conta objetos distintos e preserva os cinco grupos da página 16', () => {
  const objetos = catalogo.objetos.filter(o => o.fonte.documento === matriz && o.disciplina === 'matematica')
  const grupos = new Map<string, number>()
  for (const o of objetos) {
    assert.match(o.fonte.localizador, /p\. 16, Anexo, 2\./)
    grupos.set(o.grupo, (grupos.get(o.grupo) ?? 0) + 1)
  }
  assert.deepEqual(Object.fromEntries(grupos), {
    'Conhecimentos numéricos': 9, 'Conhecimentos geométricos': 11,
    'Conhecimentos de estatística e probabilidade': 4, 'Conhecimentos algébricos': 4,
    'Conhecimentos algébricos/geométricos': 5,
  })
  assert.deepEqual(coberturaDocumental(catalogo, matriz, 'matematica'), { total: 33, mapeados: 33, percentual: 100 })
  const nomes = catalogo.topicos.map(t => t.disciplina + '/' + t.nome.normalize('NFC').toLowerCase())
  assert.equal(new Set(nomes).size, nomes.length)
})

test('pendência justificada reduz a cobertura mesmo com recomendação complementar', () => {
  const parcial = alterar(base => {
    const o = base.objetos[0]
    base.cobertura = base.cobertura.filter(c => c.origem !== 'programa' || c.objeto !== o.id)
    o.revisao = 'pendente'
    o.justificativa = 'Revisão necessária'
    base.cobertura.push({
      id: 'teste', edicao, topico: base.topicos[0].id, origem: 'complementar',
      justificativa: 'Sugestão editorial', habilidades: [],
    })
    outraEdicao(base)
  })
  assert.deepEqual(coberturaDocumental(parcial, matriz, 'matematica'), { total: 33, mapeados: 32, percentual: 3200 / 33 })
  assert.equal(coberturaDocumental(parcial, 'outra-matriz').percentual, null)
})

test('recusa objetos sem vínculo ou justificativa e pendências já mapeadas', () => {
  assert.throws(() => alterar(b => { b.cobertura = [] }), /Mapeamento incoerente/)
  assert.throws(() => alterar(b => {
    b.objetos[0].revisao = 'pendente'
  }), /Pendência sem justificativa/)
  assert.throws(() => alterar(b => {
    b.objetos[0].revisao = 'pendente'
    b.objetos[0].justificativa = 'Teste'
  }), /Mapeamento incoerente/)
})

test('recusa referências inexistentes, IDs e vínculos duplicados', () => {
  assert.throws(() => alterar(b => { b.vestibulares.push(b.vestibulares[0]) }), /ID duplicado/)
  assert.throws(() => alterar(b => { b.objetos.push(b.objetos[0]) }), /ID duplicado/)
  assert.throws(() => alterar(b => { b.objetos[0].fonte.documento = 'ausente' }), /documentos: ID inexistente/)
  assert.throws(() => alterar(b => { b.edicoes[0].vestibular = 'ausente' }), /vestibulares: ID inexistente/)
  assert.throws(() => alterar(b => { b.objetos.shift() }), /objetos: ID inexistente/)
  assert.throws(() => alterar(b => { b.cobertura.push({ ...b.cobertura[0], id: 'copia' }) }), /Vínculo duplicado/)
})

test('recusa mistura de edições entre objeto, cobertura, habilidade e competência', () => {
  assert.throws(() => alterar(b => {
    outraEdicao(b)
    b.objetos[0].fonte.documento = 'outra-matriz'
  }), /Objeto de outra edição/)
  assert.throws(() => alterar(b => {
    outraEdicao(b)
    b.habilidades[0].fonte.documento = 'outra-matriz'
  }), /Competência de outra edição/)
  assert.throws(() => alterar(b => {
    outraEdicao(b)
    b.cobertura.find(c => c.habilidades.length)!.edicao = 'outra'
  }), /Habilidade de outra edição/)
})

test('distingue programa, ocorrência e complemento e exige justificativa dos recortes', () => {
  const base = { id: 'teste', topico: 'razoes', edicao, habilidades: [] }
  for (const origem of ['programa', 'complementar', 'prova']) {
    assert.throws(() => validar({ ...dados, cobertura: [...dados.cobertura, { ...base, origem }] }), /invalid_type|invalid_value/)
  }
  assert.throws(() => alterar(b => {
    const c = b.cobertura.find(c => c.origem === 'programa' && c.tratamento === 'desdobramento')!
    if (c.origem === 'programa') delete c.justificativa
  }), /Desdobramento sem justificativa/)
  assert.throws(() => alterar(b => { b.documentos[0].sha256 = 'inválido' }), /sha256/)
})

test('verifica ciclos indiretos de hierarquia e de pré-requisitos separadamente', () => {
  for (const relacao of ['pai', 'requisitos']) {
    assert.throws(() => alterar(b => {
      const ciclo = b.topicos.slice(0, 3)
      ciclo.forEach((t, i) => {
        const proximo = ciclo[(i + 1) % ciclo.length].id
        if (relacao === 'pai') t.pai = proximo
        else t.requisitos = [{ topico: proximo, motivo: 'Teste' }]
      })
    }), new RegExp('Ciclo em ' + relacao))
  }
})

test('aceita catálogo sem materiais e permite reutilização entre tópicos', () => {
  const vazio = alterar(b => {
    b.materiais = []
    b.revisoesMateriais = []
  })
  const compartilhado = alterar(b => {
    const [aula] = b.materiais
    b.materiais = [aula]
    b.revisoesMateriais = b.revisoesMateriais.slice(0, 2)
    aula.associacoes = b.revisoesMateriais.map(t => ({
      topico: t.id, prioridade: 'principal', justificativa: 'Teste de reutilização',
    }))
  })
  assert.equal(compartilhado.materiais[0].associacoes.length, 2)
  assert.deepEqual(coberturaDocumental(vazio, matriz), coberturaDocumental(catalogo, matriz))
})

test('recusa endereços, associações e destaques duplicados', () => {
  assert.throws(() => alterar(b => {
    b.materiais.push({ ...b.materiais[0], id: 'copia' })
  }), /Endereço duplicado/)
  assert.throws(() => alterar(b => {
    const a = b.materiais[0].associacoes
    a.push({ ...a[0], prioridade: 'alternativa' })
  }), /Vínculo duplicado/)
  assert.throws(() => alterar(b => {
    b.materiais[1].associacoes = b.materiais[0].associacoes = [{
      topico: b.topicos[0].id, prioridade: 'principal', justificativa: 'Teste de prioridade',
    }]
  }), /Mais de um material principal/)
})

test('exige referência válida, justificativa e dados da verificação', () => {
  assert.throws(() => alterar(b => { b.materiais[0].associacoes = [] }))
  assert.throws(() => alterar(b => { b.materiais[0].associacoes[0].topico = 'ausente' }), /ID inexistente/)
  assert.throws(() => alterar(b => { b.materiais[0].associacoes[0].justificativa = ' ' }))
  assert.throws(() => alterar(b => { b.materiais[0].verificacao.data = '2026-02-30' }))
  assert.throws(() => alterar(b => { b.materiais[0].autor = '' }))
  assert.throws(() => alterar(b => { delete b.materiais[0].plataforma }), /plataforma/)
  for (const endereco of ['aula.pdf', 'https://example.org/aula.pdf', 'http://example.org/']) {
    assert.throws(() => alterar(b => { b.materiais[0].endereco = endereco }), /HTTPS/)
  }
})

test('publicação, reprodução e método de avaliação têm evidências distintas', () => {
  assert.throws(() => alterar(b => { delete b.materiais[0].verificacao.reproducao }), /estado de reprodução/)
  for (const metodo of ['trecho', 'integral'] as const) {
    assert.throws(() => alterar(b => {
      b.materiais[0].verificacao = { ...b.materiais[0].verificacao, metodo, reproducao: 'pendente' }
    }), /sem reprodução/)
  }
  const base = structuredClone(catalogo)
  Object.assign(base.materiais[0].verificacao, { publicacao: 'pendente' })
  assert.throws(() => validar(base))
})

test('exige um parecer por tópico com vídeo e evidência para confirmar suficiência', () => {
  assert.throws(() => alterar(b => { b.revisoesMateriais.pop() }), /revisoesMateriais/)
  assert.throws(() => alterar(b => { b.revisoesMateriais.push(b.revisoesMateriais[0]) }), /ID duplicado/)
  assert.throws(() => alterar(b => { b.materiais = [] }), /Parecer sem videoaula/)
  assert.throws(() => alterar(b => { b.revisoesMateriais[0].justificativa = ' ' }))
  assert.throws(() => alterar(b => {
    for (const m of b.materiais) {
      if (m.verificacao.publicacao === 'confirmada') m.verificacao.metodo = 'descricao'
    }
    const [primeira, segunda] = b.materiais
    primeira.verificacao = { ...primeira.verificacao, metodo: 'integral', reproducao: 'confirmada' }
    const id = primeira.associacoes[0].topico
    if (!segunda.associacoes.some(a => a.topico === id)) {
      segunda.associacoes.push({ topico: id, prioridade: 'complementar', justificativa: 'Teste de revisão' })
    }
    b.revisoesMateriais.find(r => r.id === id)!.suficiencia = 'confirmada'
  }), /sem revisão integral/)
  const base = alterar(b => {
    const parecer = b.revisoesMateriais[0]
    parecer.suficiencia = 'confirmada'
    for (const m of b.materiais.filter(m => m.associacoes.some(a => a.topico === parecer.id))) {
      m.verificacao = { ...m.verificacao, metodo: 'integral', reproducao: 'confirmada' }
    }
  })
  assert.equal(base.revisoesMateriais[0].suficiencia, 'confirmada')
})
