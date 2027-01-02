import { z } from 'zod'

const texto = z.string().trim().min(1)
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const nomeado = { id, nome: texto }
const url = z.url({ protocol: /^https?$/ })
const arquivo = z.string().regex(/^[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_-]+)*\.pdf$/)
const fonte = z.strictObject({ documento: id, localizador: texto.optional() })
const tabela = <T extends z.ZodRawShape>(campos: T) => z.array(z.strictObject(campos))

const referencia = z.strictObject({ documento: id, localizador: texto })
const descritor = { ...nomeado, codigo: texto, fonte: referencia }
const ato = z.strictObject({
  ato: texto, item: texto, publicacao: z.iso.date().optional(), url,
  retificacoes: tabela({ publicacao: z.iso.date(), itens: texto, url }),
})

const vinculo = {
  id, topico: id, edicao: id,
  habilidades: tabela({ id, natureza: z.literal('interpretativa'), motivo: texto }),
}
const cobertura = z.discriminatedUnion('origem', [
  z.strictObject({
    ...vinculo, origem: z.literal('programa'), objeto: id,
    tratamento: z.enum(['explicito', 'desdobramento']), justificativa: texto.optional(),
  }),
  z.strictObject({ ...vinculo, origem: z.literal('prova'), fonte: referencia }),
  z.strictObject({
    ...vinculo, origem: z.literal('complementar'), justificativa: texto, fonte: fonte.optional(),
  }),
])

const caderno = z.strictObject({
  tipo: z.enum(['prova', 'gabarito']), modalidade: z.literal('regular'),
  dia: z.int().positive(), numero: z.int().positive(), cor: id, retificacoes: texto,
})
const classificacao = z.discriminatedUnion('estado', [
  z.strictObject({
    estado: z.literal('classificada'), principal: id, secundarios: id.array(),
    justificativa: texto, ambiguidade: texto.optional(),
  }),
  z.strictObject({ estado: z.literal('pendente'), justificativa: texto }),
])
const chave = { id, questao: id, fonte: z.strictObject({ documento: id, pagina: z.int().positive() }) }
const gabarito = z.discriminatedUnion('situacao', [
  z.strictObject({
    ...chave, situacao: z.literal('valida'), resposta: z.enum(['A', 'B', 'C', 'D', 'E']),
    resolucao: z.strictObject({
      estado: z.enum(['gerada', 'revisada', 'aprovada']), texto,
      resposta: z.enum(['A', 'B', 'C', 'D', 'E']).optional(),
      revisaoMatematica: texto.optional(), aprovacaoEditorial: texto.optional(),
    }).optional(),
  }),
  z.strictObject({ ...chave, situacao: z.literal('anulada') }),
])

const esquema = z.strictObject({
  vestibulares: tabela(nomeado),
  edicoes: tabela({ ...nomeado, vestibular: id, curricular: z.literal(true).optional(), ano: z.int().min(1000).max(9999).optional() }),
  disciplinas: tabela({ ...nomeado, area: id.optional() }),
  eixos: tabela({ ...nomeado, disciplina: id }),
  topicos: tabela({
    ...nomeado, disciplina: id, eixo: id, pai: id.optional(), objetivo: texto.optional(),
    requisitos: tabela({ topico: id, motivo: texto }),
  }),
  competencias: tabela({ ...descritor, area: id }),
  habilidades: tabela({ ...descritor, competencia: id }),
  documentos: tabela({
    ...nomeado, orgao: texto, edicao: id, url, consulta: z.iso.date(),
    publicacao: z.iso.date().optional(), versao: texto.optional(),
    sha256: z.string().regex(/^[a-f0-9]{64}$/).optional(), aplicabilidade: ato.optional(),
    caderno: caderno.optional(),
  }),
  objetos: tabela({
    ...nomeado, disciplina: id.optional(), area: id.optional(), grupo: texto, fonte: referencia,
    revisao: z.enum(['mapeado', 'pendente']), justificativa: texto.optional(),
  }),
  cobertura: cobertura.array(),
  materiais: tabela({
    ...nomeado, autor: texto, plataforma: texto.optional(),
    verificacao: z.strictObject({
      data: z.iso.date(), publicacao: z.enum(['confirmada', 'documentada-externamente']),
      reproducao: z.enum(['pendente', 'confirmada']).optional(),
      metodo: z.enum(['referencia-externa', 'descricao', 'capitulos', 'transcricao', 'trecho', 'integral']),
    }),
    associacoes: tabela({
      topico: id, prioridade: z.enum(['principal', 'alternativa', 'complementar', 'resolucao']), justificativa: texto,
      capitulos: tabela({ nome: texto, inicioSegundos: z.int().nonnegative() }).min(1).optional(),
    }).min(1),
    tipo: z.enum(['videoaula', 'playlist', 'obra', 'audiovisual', 'artigo', 'livro', 'apostila',
      'pdf', 'exercicio', 'prova', 'gabarito']),
    endereco: z.union([url, arquivo]), direitos: texto, fonte: fonte.optional(),
  }),
  revisoesMateriais: tabela({
    id, suficiencia: z.enum(['pendente', 'parcial', 'prevista', 'confirmada']), justificativa: texto,
  }),
  questoes: tabela({
    id, numero: z.int().positive(), idioma: z.enum(['ingles', 'espanhol']).optional(), classificacao,
    fonte: z.strictObject({ documento: id, paginas: z.array(z.int().positive()).min(1) }),
  }),
  gabaritos: gabarito.array(),
  listas: tabela({ ...nomeado, disciplina: id.optional(), questoes: id.array().min(1) }),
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
      for (const requisito of topico.requisitos) visitar(requisito.topico)
    }
    caminho.delete(id)
    visitados.add(id)
  }

  for (const topico of topicos) visitar(topico.id)
}

function exigirUnicos(valores: string[], contexto: string) {
  if (new Set(valores).size !== valores.length) throw Error('Vínculo duplicado em ' + contexto)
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
  exigirUnicos(dados.edicoes.filter(e => e.curricular).map(e => e.vestibular), 'edição curricular')
  for (const eixo of dados.eixos) conferir('disciplinas', eixo.disciplina)
  const areaDisciplina = new Map(dados.disciplinas.map(d => [d.id, d.area]))
  for (const objeto of dados.objetos) {
    if (!!objeto.disciplina === !!objeto.area) throw Error('Informe disciplina ou área em ' + objeto.id)
    if (objeto.disciplina) conferir('disciplinas', objeto.disciplina)
    if (objeto.area && !dados.competencias.some(c =>
      c.area === objeto.area && c.fonte.documento === objeto.fonte.documento
    )) throw Error('Área sem competência na fonte de ' + objeto.id)
  }
  for (const t of dados.topicos) {
    conferir('eixos', t.eixo)
    if (!dados.eixos.some(e => e.id === t.eixo && e.disciplina === t.disciplina)) {
      throw Error('Eixo de outra disciplina em ' + t.id)
    }
    conferir('disciplinas', t.disciplina)
    const requisitos = t.requisitos.map(r => r.topico)
    exigirUnicos(requisitos, t.id)
    conferir('topicos', ...requisitos)
    if (t.pai) conferir('topicos', t.pai)
    if (t.pai === t.id || requisitos.includes(t.id)) throw Error('Autorreferência em ' + t.id)
  }
  verificarCiclos(dados.topicos, 'pai')
  verificarCiclos(dados.topicos, 'requisitos')

  const competencias = new Map(dados.competencias.map(c => [c.id, edicaoDa(c.fonte)]))
  exigirUnicos(dados.competencias.map(c => [c.fonte.documento, c.area, c.codigo].join('/')), 'competências')
  const areas = new Map(dados.competencias.map(c => [c.id, c.area]))
  const habilidades = new Map<string, string>()
  for (const h of dados.habilidades) {
    conferir('competencias', h.competencia)
    const edicao = edicaoDa(h.fonte)
    if (competencias.get(h.competencia) !== edicao) throw Error('Competência de outra edição em ' + h.id)
    habilidades.set(h.id, edicao)
  }
  exigirUnicos(dados.habilidades.map(h => [h.fonte.documento, areas.get(h.competencia), h.codigo].join('/')), 'habilidades')
  const areaHabilidade = new Map(dados.habilidades.map(h => [h.id, areas.get(h.competencia)]))
  const porObjeto = new Map(dados.objetos.map(o => [o.id, o]))
  const disciplinaTopico = new Map(dados.topicos.map(t => [t.id, t.disciplina]))
  const objetos = new Map(dados.objetos.map(o => [o.id, edicaoDa(o.fonte)]))
  const mapeados = new Set<string>()
  const pares = new Set<string>()
  for (const c of dados.cobertura) {
    conferir('topicos', c.topico)
    conferir('edicoes', c.edicao)
    const ids = c.habilidades.map(h => h.id)
    exigirUnicos(ids, c.id)
    conferir('habilidades', ...ids)
    if (ids.some(id => habilidades.get(id) !== c.edicao)) {
      throw Error('Habilidade de outra edição em ' + c.id)
    }
    const disciplina = disciplinaTopico.get(c.topico)!
    const area = areaDisciplina.get(disciplina)
    if (area && ids.some(id => areaHabilidade.get(id) !== area)) {
      throw Error('Habilidade de outra área em ' + c.id)
    }
    if (c.origem === 'programa') {
      conferir('objetos', c.objeto)
      if (objetos.get(c.objeto) !== c.edicao) throw Error('Objeto de outra edição em ' + c.id)
      if (c.tratamento === 'desdobramento' && !c.justificativa) {
        throw Error('Desdobramento sem justificativa em ' + c.id)
      }
      const objeto = porObjeto.get(c.objeto)!
      if (objeto.area ? objeto.area !== area : objeto.disciplina !== disciplina) {
        throw Error('Objeto de outra disciplina em ' + c.id)
      }
      const par = c.objeto + '/' + c.topico
      if (pares.has(par)) throw Error('Vínculo duplicado em ' + c.id)
      pares.add(par)
      mapeados.add(c.objeto)
    } else if (c.fonte && edicaoDa(c.fonte) !== c.edicao) {
      throw Error('Edição divergente em ' + c.id)
    }
  }
  for (const o of dados.objetos) {
    if (o.revisao === 'pendente' && !o.justificativa) throw Error('Pendência sem justificativa em ' + o.id)
    if (mapeados.has(o.id) !== (o.revisao === 'mapeado')) throw Error('Mapeamento incoerente em ' + o.id)
  }
  for (const edicao of dados.edicoes.filter(e => e.curricular)) {
    if (!dados.cobertura.some(c => c.edicao === edicao.id)) throw Error('Edição curricular sem cobertura')
  }
  const enderecos = new Set<string>()
  const principais = new Set<string>()
  const topicosComVideo = new Set<string>()
  const topicosComRevisaoIncompleta = new Set<string>()
  for (const m of dados.materiais) {
    const link = /^https?:/i.test(m.endereco) ? new URL(m.endereco) : undefined
    if (link?.username || link?.password) throw Error('Credenciais no endereço de ' + m.id)
    const video = m.tipo === 'videoaula' || m.tipo === 'audiovisual' || m.tipo === 'playlist'
    const { publicacao, reproducao, metodo } = m.verificacao
    if (publicacao === 'documentada-externamente' &&
        (!video || reproducao !== 'pendente' || !['referencia-externa', 'capitulos'].includes(metodo))) {
      throw Error('Evidência externa incompatível com a verificação em ' + m.id)
    }
    const youtube = (m.tipo === 'videoaula' || m.tipo === 'audiovisual') && link?.hostname === 'www.youtube.com'
    if (youtube && !/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(m.endereco)) {
      throw Error('Use o endereço canônico do vídeo do YouTube em ' + m.id)
    }
    if (video) {
      if (!reproducao) throw Error('Falta estado de reprodução em ' + m.id)
      if ((metodo === 'trecho' || metodo === 'integral') && reproducao !== 'confirmada') {
        throw Error('Avaliação audiovisual sem reprodução em ' + m.id)
      }
      if (!m.plataforma || link?.protocol !== 'https:' || /\.pdf$/i.test(link.pathname)) {
        throw Error('Vídeo sem plataforma ou publicação HTTPS em ' + m.id)
      }
    }
    if (!video && reproducao) throw Error('Reprodução em material não audiovisual: ' + m.id)
    // O fragmento pode identificar uma aula específica dentro de um módulo.
    const endereco = link?.href ?? m.endereco
    if (enderecos.has(endereco)) throw Error('Endereço duplicado em ' + m.id)
    enderecos.add(endereco)
    const topicos = m.associacoes.map(a => a.topico)
    conferir('topicos', ...topicos)
    exigirUnicos(topicos, m.id)
    for (const a of m.associacoes) {
      if (a.capitulos) {
        if (!youtube || m.plataforma !== 'YouTube') throw Error('Capítulos exigem videoaula do YouTube em ' + m.id)
        let anterior = -1
        for (const capitulo of a.capitulos) {
          if (capitulo.inicioSegundos <= anterior) throw Error('Capítulos fora de ordem ou repetidos em ' + m.id)
          anterior = capitulo.inicioSegundos
        }
      }
      if (video) {
        topicosComVideo.add(a.topico)
        if (metodo !== 'integral') topicosComRevisaoIncompleta.add(a.topico)
      }
      if (a.prioridade !== 'principal') continue
      if (principais.has(a.topico)) throw Error('Mais de um material principal em ' + a.topico)
      principais.add(a.topico)
    }
    if (m.fonte) edicaoDa(m.fonte)
  }
  // Cada parecer avalia o conjunto de aulas do tópico, independentemente da edição.
  conferir('revisoesMateriais', ...topicosComVideo)
  for (const r of dados.revisoesMateriais) {
    conferir('topicos', r.id)
    if (!topicosComVideo.has(r.id)) throw Error('Parecer sem videoaula ou playlist em ' + r.id)
    if (r.suficiencia === 'confirmada' && topicosComRevisaoIncompleta.has(r.id)) {
      throw Error('Suficiência confirmada sem revisão integral em ' + r.id)
    }
  }
  const referencias = new Set<string>()
  for (const d of dados.documentos) {
    if (!d.caderno) continue
    const { tipo, modalidade, dia } = d.caderno
    const referencia = [d.edicao, modalidade, dia, tipo].join('/')
    if (referencias.has(referencia)) throw Error('Caderno de referência duplicado em ' + d.edicao)
    referencias.add(referencia)
    const link = new URL(d.url)
    const edicao = dados.edicoes.find(e => e.id === d.edicao)!
    if (!edicao.ano) throw Error('Falta o ano da edição em ' + d.id)
    const origemIncorreta = edicao.vestibular === 'enem' && link.origin !== 'https://download.inep.gov.br'
    if (origemIncorreta || link.protocol !== 'https:' || link.username || link.password || link.hash || !d.sha256) {
      throw Error('Fonte ou hash inválido em ' + d.id)
    }
  }
  function identificar(documento: string, tipo: 'prova' | 'gabarito') {
    conferir('documentos', documento)
    const { edicao, caderno } = documentos.get(documento)!
    if (caderno?.tipo !== tipo) throw Error('Documento incompatível com ' + tipo)
    const { modalidade, dia, cor, numero } = caderno
    return { edicao, prefixo: edicao + '-' + modalidade + '-dia' + dia + '-' + cor, numero }
  }
  const provas = new Map<string, ReturnType<typeof identificar>>()
  for (const q of dados.questoes) {
    const prova = identificar(q.fonte.documento, 'prova')
    const alternativa = prova.prefixo.startsWith('enem-') && prova.prefixo.includes('-dia1-') && q.numero <= 5
    if (alternativa !== Boolean(q.idioma)) throw Error('Idioma incompatível em ' + q.id)
    const sufixo = q.idioma ? '-' + q.idioma : ''
    if (q.id !== prova.prefixo + '-' + q.numero + sufixo) throw Error('Identidade divergente em ' + q.id)
    const paginas = q.fonte.paginas
    if (paginas.some((p, i) => p !== paginas[0] + i)) throw Error('Páginas descontínuas em ' + q.id)
    provas.set(q.id, prova)
    const c = q.classificacao
    if (c.estado === 'pendente') continue
    const temas = [c.principal, ...c.secundarios]
    conferir('topicos', ...temas)
    exigirUnicos(temas, q.id)
  }
  exigirUnicos(dados.gabaritos.map(g => g.questao), 'gabaritos')
  for (const g of dados.gabaritos) {
    conferir('questoes', g.questao)
    if (g.id !== g.questao + '-gabarito') throw Error('Identidade divergente em ' + g.id)
    if (g.situacao === 'valida' && g.resolucao) {
      const r = g.resolucao
      if (r.resposta && r.resposta !== g.resposta) throw Error('Resolução divergente em ' + g.id)
      if (r.estado !== 'gerada' && (!r.resposta || !r.revisaoMatematica)) {
        throw Error('Falta revisão matemática em ' + g.id)
      }
      if (r.estado === 'aprovada' && (!r.aprovacaoEditorial || r.aprovacaoEditorial === r.revisaoMatematica)) {
        throw Error('Falta aprovação editorial independente em ' + g.id)
      }
    }
    const prova = provas.get(g.questao)!
    const chave = identificar(g.fonte.documento, 'gabarito')
    if (prova.edicao !== chave.edicao) throw Error('Gabarito de outra edição')
    if (prova.prefixo !== chave.prefixo || prova.numero !== chave.numero) {
      throw Error('Gabarito de outro caderno em ' + g.questao)
    }
  }
  if (dados.gabaritos.length !== dados.questoes.length) throw Error('Questão sem gabarito')
  const aptas = new Map(questoesDePratica(dados).map(q => [q.id, q.classificacao]))
  for (const l of dados.listas) {
    conferir('questoes', ...l.questoes)
    exigirUnicos(l.questoes, l.id)
    if (l.disciplina) conferir('disciplinas', l.disciplina)
    for (const id of l.questoes) {
      const c = aptas.get(id)
      if (c?.estado !== 'classificada') throw Error('Questão indisponível em ' + l.id)
      if (l.disciplina && ![c.principal, ...c.secundarios].some(t => disciplinaTopico.get(t) === l.disciplina)) {
        throw Error('Questão fora da disciplina em ' + l.id)
      }
    }
  }
  return dados
}

// Recebe um catálogo validado. Apenas objetos do documento selecionado entram na base.
export function coberturaDocumental(dados: Catalogo, documento: string, disciplina?: string) {
  const area = dados.disciplinas.find(d => d.id === disciplina)?.area
  const objetos = dados.objetos.filter(o => o.fonte.documento === documento &&
    (!disciplina || o.disciplina === disciplina || (area && o.area === area)))
  // Em anexo comum, conte apenas os vínculos da disciplina solicitada.
  const topicos = new Set(dados.topicos.filter(t => t.disciplina === disciplina).map(t => t.id))
  const vinculados = new Set(dados.cobertura.flatMap(c =>
    c.origem === 'programa' && topicos.has(c.topico) ? [c.objeto] : []))
  const total = objetos.length
  const mapeados = objetos.filter(o => disciplina ? vinculados.has(o.id) : o.revisao === 'mapeado').length
  return { total, mapeados, percentual: total ? 100 * mapeados / total : null }
}

export function questoesDePratica(dados: Catalogo) {
  const validas = new Set(dados.gabaritos.filter(g => g.situacao === 'valida').map(g => g.questao))
  return dados.questoes.filter(q => q.classificacao.estado === 'classificada' && validas.has(q.id))
}
