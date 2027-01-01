import { questoesDePratica, type Catalogo } from './catalogo.ts'

// Projeção feita durante o build ou na CLI. Não enviar o catálogo completo ao navegador.
export function montarBanco(dados: Catalogo) {
  const documentos = new Map(dados.documentos.map(d => [d.id, d]))
  const edicoes = new Map(dados.edicoes.map(e => [e.id, e]))
  const chaves = new Map(dados.gabaritos.map(g => [g.questao, g]))
  const temas = new Set<string>()
  const exames = new Set<string>()
  const questoes = questoesDePratica(dados).map(q => {
    const g = chaves.get(q.id)!
    const c = q.classificacao
    if (g.situacao !== 'valida' || c.estado !== 'classificada') throw Error(q.id)
    const prova = documentos.get(q.fonte.documento)!
    const edicao = edicoes.get(prova.edicao)!
    exames.add(edicao.vestibular)
    const topicos = [c.principal, ...c.secundarios]
    for (const t of topicos) temas.add(t)
    return {
      id: q.id, numero: q.numero, edicao: edicao.nome, ano: edicao.ano!, vestibular: edicao.vestibular,
      ...(q.idioma ? { idioma: q.idioma } : {}),
      topicos, paginas: q.fonte.paginas, prova: prova.id, resposta: g.resposta,
      gabarito: g.fonte.documento, paginaGabarito: g.fonte.pagina,
      comentario: g.resolucao?.estado === 'aprovada' ? g.resolucao.texto : undefined,
    }
  })
  const topicos = dados.topicos.filter(t => temas.has(t.id)).map(({ id, nome, eixo, disciplina }) =>
    ({ id, nome, eixo, disciplina }))
  return {
    eixos: dados.eixos.filter(e => topicos.some(t => t.eixo === e.id)),
    questoes, topicos, listas: dados.listas,
    vestibulares: dados.vestibulares.filter(v => exames.has(v.id)),
    disciplinas: dados.disciplinas.filter(d => topicos.some(t => t.disciplina === d.id)),
    documentos: dados.documentos.filter(d => d.caderno).map(({ id, url, nome, sha256, caderno }) =>
      ({ id, url, nome, sha256, caderno: caderno! })),
  }
}

export type Banco = ReturnType<typeof montarBanco>
