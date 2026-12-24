import { z } from 'zod'

const texto = z.string().trim().min(1)
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const nomeado = { id, nome: texto }
const url = z.url({ protocol: /^https?$/ })
const arquivo = z.string().regex(/^[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_-]+)*\.pdf$/)
const fonte = z.strictObject({ documento: id, localizador: texto.optional() })
const tabela = <T extends z.ZodRawShape>(campos: T) => z.array(z.strictObject(campos))

const esquema = z.strictObject({
  vestibulares: tabela(nomeado),
  edicoes: tabela({ ...nomeado, vestibular: id }),
  disciplinas: tabela(nomeado),
  topicos: tabela({
    ...nomeado, disciplina: id, pai: id.optional(), requisitos: id.array(),
  }),
  competencias: tabela({ ...nomeado, fonte }),
  habilidades: tabela({ ...nomeado, competencia: id, fonte }),
  documentos: tabela({ ...nomeado, orgao: texto, edicao: id, url }),
  cobertura: tabela({
    id, topico: id, edicao: id, habilidades: id.array(),
    origem: z.enum(['programa', 'prova', 'complementar']),
    fonte: fonte.optional(), justificativa: texto.optional(),
  }),
  materiais: tabela({
    ...nomeado, topicos: id.array().min(1),
    tipo: z.enum(['videoaula', 'playlist', 'artigo', 'livro', 'apostila',
      'pdf', 'exercicio', 'prova', 'gabarito']),
    endereco: z.union([url, arquivo]), direitos: texto, fonte: fonte.optional(),
  }),
  questoes: tabela({ id, numero: texto, topicos: id.array().min(1), fonte }),
  gabaritos: tabela({ id, questao: id, resposta: texto, fonte }),
  listas: tabela({ ...nomeado, questoes: id.array().min(1) }),
})

export type Catalogo = z.infer<typeof esquema>

function verificarCiclos(topicos: Catalogo['topicos'], relacao: 'pai' | 'requisitos') {
  const indice = new Map(topicos.map(t => [t.id, t]))
  const caminho = new Set<string>()
  const visitados = new Set<string>()

  function visitar(id: string) {
    if (visitados.has(id)) return
    if (caminho.has(id)) throw Error('Ciclo em ' + relacao + ': ' + id)
    caminho.add(id)
    const topico = indice.get(id)!
    if (relacao === 'pai') {
      if (topico.pai) visitar(topico.pai)
    } else {
      for (const requisito of topico.requisitos) visitar(requisito)
    }
    caminho.delete(id)
    visitados.add(id)
  }

  for (const topico of topicos) visitar(topico.id)
}

export function validar(entrada: unknown): Catalogo {
  const dados = esquema.parse(entrada)
  const indices = new Map<string, Set<string>>()
  for (const [nome, registros] of Object.entries(dados)) {
    const ids = new Set(registros.map(r => r.id))
    if (ids.size !== registros.length) throw Error('ID duplicado em ' + nome)
    indices.set(nome, ids)
  }

  function conferir(tabela: keyof Catalogo, ...ids: string[]) {
    for (const valor of ids) {
      if (!indices.get(tabela)?.has(valor)) throw Error(tabela + ': ID inexistente ' + valor)
    }
  }

  const documentos = new Map(dados.documentos.map(d => [d.id, d]))
  function edicaoDa(ref: z.infer<typeof fonte>) {
    conferir('documentos', ref.documento)
    return documentos.get(ref.documento)!.edicao
  }

  for (const e of dados.edicoes) conferir('vestibulares', e.vestibular)
  for (const d of dados.documentos) conferir('edicoes', d.edicao)
  for (const t of dados.topicos) {
    conferir('disciplinas', t.disciplina)
    conferir('topicos', ...t.requisitos)
    if (t.pai) conferir('topicos', t.pai)
    if (t.pai === t.id || t.requisitos.includes(t.id)) throw Error('Autorreferência em ' + t.id)
  }
  verificarCiclos(dados.topicos, 'pai')
  verificarCiclos(dados.topicos, 'requisitos')

  const competencias = new Map(dados.competencias.map(c => [c.id, edicaoDa(c.fonte)]))
  const habilidades = new Map<string, string>()
  for (const h of dados.habilidades) {
    conferir('competencias', h.competencia)
    const edicao = edicaoDa(h.fonte)
    if (competencias.get(h.competencia) !== edicao) throw Error('Competência de outra edição em ' + h.id)
    habilidades.set(h.id, edicao)
  }
  for (const c of dados.cobertura) {
    conferir('topicos', c.topico)
    conferir('edicoes', c.edicao)
    conferir('habilidades', ...c.habilidades)
    if (c.habilidades.some(id => habilidades.get(id) !== c.edicao)) {
      throw Error('Habilidade de outra edição em ' + c.id)
    }
    if (c.fonte && edicaoDa(c.fonte) !== c.edicao) throw Error('Edição divergente em ' + c.id)
    if (c.origem === 'complementar') {
      if (!c.justificativa) throw Error('Recomendação sem justificativa')
    } else if (!c.fonte) throw Error('Cobertura oficial sem fonte')
  }
  for (const m of dados.materiais) {
    conferir('topicos', ...m.topicos)
    if (m.fonte) edicaoDa(m.fonte)
  }
  const questoes = new Map(dados.questoes.map(q => [q.id, q]))
  for (const q of dados.questoes) {
    conferir('topicos', ...q.topicos)
    edicaoDa(q.fonte)
  }
  for (const g of dados.gabaritos) {
    conferir('questoes', g.questao)
    if (edicaoDa(g.fonte) !== edicaoDa(questoes.get(g.questao)!.fonte)) {
      throw Error('Gabarito de outra edição')
    }
  }
  for (const l of dados.listas) conferir('questoes', ...l.questoes)
  return dados
}
