import dados from '../../data/catalogo.json' with { type: 'json' }
import { validar, type Catalogo } from './catalogo.ts'

export type Topico = Catalogo['topicos'][number]

export function montarIndice(base: Catalogo) {
  return base.vestibulares.map(vestibular => {
    const url = '/' + vestibular.id + '/'
    const edicao = base.edicoes.find(e => e.vestibular === vestibular.id && e.curricular)
    const vinculos = base.cobertura.filter(c => c.edicao === edicao?.id)
    const incluidos = new Set(vinculos.map(c => c.topico))
    const topicos = base.topicos.filter(t => incluidos.has(t.id))
    const disciplinas = base.disciplinas.flatMap(d => {
      const itens = topicos.filter(t => t.disciplina === d.id)
      if (!itens.length) return []

      const eixos = new Map<string, Topico[]>()
      for (const item of itens) {
        if (!eixos.has(item.eixo)) eixos.set(item.eixo, [])
        eixos.get(item.eixo)!.push(item)
      }
      // A mesma ordem de leitura orienta a lista e a navegação anterior/próximo.
      const grupos = Array.from(eixos, ([id, membros]) => {
        const nome = base.eixos.find(e => e.id === id)!.nome
        const raizes = membros.filter(t => !membros.some(m => m.id === t.pai))
        function percorrer(t: Topico): Topico[] {
          return [t, ...membros.filter(m => m.pai === t.id).flatMap(percorrer)]
        }
        return { nome, raizes, itens: raizes.flatMap(percorrer) }
      })
      return [{ ...d, url: url + d.id + '/', grupos, itens: grupos.flatMap(g => g.itens) }]
    })
    return { ...vestibular, url, edicao, disciplinas, vinculos, topicos }
  })
}

export const catalogo = validar(dados)
export const exames = montarIndice(catalogo)
export type Exame = typeof exames[number]
export type Disciplina = Exame['disciplinas'][number]

export function rota(exame: Exame, topico: Topico) {
  return exame.url + topico.disciplina + '/' + topico.id + '/'
}

export function materiaisDoTopico(base: Catalogo, topico: string) {
  const ordem = { principal: 0, alternativa: 1, complementar: 2, resolucao: 3 }
  return base.materiais.flatMap(material => {
    const vinculo = material.associacoes.find(a => a.topico === topico)
    return vinculo ? [{ material, ordem: ordem[vinculo.prioridade] }] : []
  }).sort((a, b) => a.ordem - b.ordem).map(item => item.material)
}

export function linksDaAula(material: Catalogo['materiais'][number], topico: string) {
  const capitulos = material.associacoes.find(a => a.topico === topico)?.capitulos
  if (!capitulos) return [{ nome: material.nome, endereco: material.endereco }]
  return capitulos.map(({ nome, inicioSegundos: s }) => {
    const endereco = new URL(material.endereco)
    endereco.searchParams.set('t', s + 's')
    const tempo = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
      .map(n => String(n).padStart(2, '0')).join(':')
    return { nome: nome + ' (' + tempo + ')', endereco: endereco.href }
  })
}
