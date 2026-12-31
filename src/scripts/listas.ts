import { novaAba } from '../lib/links'
import type { Banco } from '../lib/pratica'
import { apresentar, filtrar, ordenar, predefinida, resumo, titulo, type Filtros } from '../lib/listas'

const banco: Banco = JSON.parse(document.querySelector('#banco')!.textContent!)
const montagem = document.querySelector<HTMLElement>('#montagem')!
const form = document.querySelector<HTMLFormElement>('#filtros')!
const resultado = document.querySelector<HTMLElement>('#resultado')!
const setaExterna = document.querySelector<HTMLTemplateElement>('#seta-externa')!
const respostas = document.querySelector<HTMLDetailsElement>('#respostas')!
const quantidade = form.querySelector<HTMLInputElement>('[name=quantidade]')!
const gerar = form.querySelector<HTMLButtonElement>('[type=submit]')!
const secundarios = form.querySelector<HTMLInputElement>('[name=secundarios]')!
const mais = form.querySelector<HTMLDetailsElement>('#mais')!
const limpar = form.querySelector<HTMLButtonElement>('[type=reset]')!
const opcoes = [...form.querySelectorAll<HTMLInputElement>('input[type=checkbox]')]
const seletores = [...form.querySelectorAll('select')]
const temas = new Map(banco.topicos.map(t => [t.id, t]))
const campos = (nome: string) => [...form.querySelectorAll<HTMLInputElement>('[name=' + nome + ']')]
const marcados = (nome: string) => campos(nome).filter(c => c.checked).map(c => c.value)
const plural = (n: number) => n === 1 ? '1 questão' : n + ' questões'
let controle: HTMLElement = gerar

function filtros(): Filtros {
  const eixos = marcados('eixos')
  const topicos = marcados('topicos')
  return {
    vestibulares: marcados('vestibulares'), disciplinas: marcados('disciplinas'),
    anos: marcados('anos').map(Number), secundarios: secundarios.checked,
    eixos: eixos.length ? eixos : undefined, topicos: topicos.length ? topicos : undefined,
    quantidade: quantidade.valueAsNumber,
    ordem: form.querySelector<HTMLSelectElement>('[name=ordem]')!.value === 'aleatoria' ? 'aleatoria' : 'cronologica',
  }
}

function atualizar() {
  const disciplinas = marcados('disciplinas')
  for (const campo of campos('eixos')) {
    const mostrar = disciplinas.includes(campo.dataset.disciplina!)
    campo.parentElement!.hidden = !mostrar
    if (!mostrar) campo.checked = false
  }
  const eixos = marcados('eixos')
  for (const campo of campos('topicos')) {
    const t = temas.get(campo.value)!
    const mostrar = disciplinas.includes(t.disciplina) && (!eixos.length || eixos.includes(t.eixo))
    campo.parentElement!.hidden = !mostrar
    if (!mostrar) campo.checked = false
  }
  for (const grupo of ['eixos', 'topicos']) {
    const ids = marcados(grupo)
    const nome = grupo === 'eixos' ? banco.eixos.find(e => e.id === ids[0])?.nome : temas.get(ids[0])?.nome
    form.querySelector('#' + grupo + ' summary span')!.textContent = ids.length > 1
      ? ids.length + ' selecionados' : nome ?? 'Todos'
  }
  const f = filtros()
  const total = filtrar(banco, f).length
  gerar.disabled = total === 0
  const desejadas = quantidade.valueAsNumber
  mais.querySelector('summary span')!.textContent = quantidade.validity.valid ? 'Até ' + plural(desejadas) : ''
  limpar.hidden = opcoes.every(c => c.checked === c.defaultChecked)
    && quantidade.value === quantidade.defaultValue
    && seletores.every(c => c.selectedIndex === 0)

  const aviso = total && desejadas > total ? ' · A lista terá ' + plural(total) : ''
  let mensagem = plural(total) + (total === 1 ? ' encontrada' : ' encontradas') + aviso
  if (!total) {
    if (!f.anos?.length) mensagem = 'Selecione um ano em Mais filtros.'
    else if (!f.secundarios && filtrar(banco, { ...f, secundarios: true }).length) {
      mensagem = 'Inclua tópicos secundários em Mais filtros.'
    } else mensagem = 'Nenhuma questão encontrada'
  }
  form.querySelector('output')!.textContent = mensagem
}

function criar<K extends keyof HTMLElementTagNameMap>(tag: K, texto = '') {
  const el = document.createElement(tag)
  el.textContent = texto
  return el
}

function link(texto: string, url: string, nome: string) {
  const a = criar('a', texto)
  a.href = url
  for (const [chave, valor] of Object.entries(novaAba(nome))) a.setAttribute(chave, valor)
  a.append(setaExterna.content.cloneNode(true))
  return a
}

function exibir(itens: Banco['questoes'], nome: string, modo: string, recorte: Filtros) {
  const questoes = resultado.querySelector('#questoes')!
  const chave = respostas.querySelector('ol')!
  const comentarios = respostas.querySelector('div')!
  for (const el of [questoes, chave, comentarios]) el.replaceChildren()
  const h1 = resultado.querySelector('h1')!
  h1.textContent = nome
  resultado.querySelector('#resumo')!.textContent = resumo(banco, itens) + ' · ' + plural(itens.length)
  respostas.hidden = modo === 'sem'
  respostas.open = false
  apresentar(banco, itens, recorte).forEach((q, i) => {
    const li = criar('li')
    const info = criar('div')
    info.append(criar('strong', q.nome), criar('p', q.assunto))
    const fonte = criar('div')
    const pagina = 'p. ' + q.paginas.join(', ')
    const prova = link('Abrir prova · ' + pagina, q.url, 'Abrir prova, ' + pagina + ', ' + q.nome)
    fonte.append(prova, criar('p', q.caderno))
    li.append(criar('span', (i + 1) + '.'), info, fonte)
    questoes.append(li)
    if (modo === 'sem') return
    const resposta = criar('li', (i + 1) + '. ')
    const oficial = link(q.resposta, q.chave, q.resposta + ', abrir gabarito oficial de ' + q.nome)
    resposta.append(oficial)
    chave.append(resposta)
    if (modo === 'comentado' && q.comentario) comentarios.append(criar('p', (i + 1) + '. ' + q.comentario))
  })
  montagem.hidden = true
  resultado.hidden = false
  h1.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

quantidade.addEventListener('invalid', () => { mais.open = true })
form.addEventListener('input', atualizar)
form.addEventListener('reset', () => {
  for (const grupo of form.querySelectorAll('details')) grupo.open = false
  requestAnimationFrame(() => {
    atualizar()
    form.querySelector<HTMLInputElement>('input')!.focus()
  })
})
form.addEventListener('submit', evento => {
  evento.preventDefault()
  const f = filtros()
  const itens = ordenar(filtrar(banco, f), f)
  if (!itens.length) return
  controle = gerar
  exibir(itens, titulo(banco, f), String(new FormData(form).get('gabarito')), f)
})
for (const botao of montagem.querySelectorAll<HTMLButtonElement>('[data-lista]')) {
  botao.disabled = false
  botao.addEventListener('click', () => {
    controle = botao
    const lista = banco.listas.find(l => l.id === botao.dataset.lista)!
    exibir(predefinida(banco, lista.id), botao.textContent!, 'simples',
      lista.disciplina ? { disciplinas: [lista.disciplina] } : {})
  })
}
document.querySelector('#voltar')!.addEventListener('click', () => {
  resultado.hidden = true
  montagem.hidden = false
  controle.focus()
})

let aberto = false
window.addEventListener('beforeprint', () => {
  aberto = respostas.open
  if (!respostas.hidden) respostas.open = true
})
window.addEventListener('afterprint', () => { respostas.open = aberto })
document.querySelector('#imprimir')!.addEventListener('click', () => window.print())

const parametros = new URLSearchParams(location.search)
const topico = campos('topicos').find(c => c.value === parametros.get('topico'))
if (topico) {
  const vestibular = parametros.get('vestibular')
  if (banco.vestibulares.some(v => v.id === vestibular)) {
    for (const campo of campos('vestibulares')) campo.checked = campo.value === vestibular
  }
  topico.checked = true
  secundarios.checked = true
  quantidade.value = String(filtrar(banco, filtros()).length || 1)
}
form.hidden = false
atualizar()
