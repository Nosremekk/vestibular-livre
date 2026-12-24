const chave = 'vestibular-livre:progresso:v1'
const controles = document.querySelectorAll<HTMLInputElement>('input[data-topico]')
const indicadores = document.querySelectorAll<HTMLElement>('[data-progresso]')
let memoria = new Set<string>()
let temporario = false

function avisar() {
  temporario = true
  document.getElementById('aviso')!.hidden = false
}

function ler() {
  if (temporario) return memoria
  let salvo
  try {
    salvo = localStorage.getItem(chave)
  } catch {
    avisar()
    return memoria
  }
  if (salvo) {
    try {
      const lista: unknown = JSON.parse(salvo)
      if (Array.isArray(lista)) {
        return new Set<string>(lista.filter(id => typeof id === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)))
      }
    } catch {
      // JSON corrompido será substituído na próxima marcação.
    }
  }
  return new Set<string>()
}

function mostrar(concluidos: Set<string>) {
  memoria = concluidos
  for (const controle of controles) {
    controle.checked = concluidos.has(controle.value)
    controle.disabled = false
  }
  for (const indicador of indicadores) {
    const ids = indicador.dataset.progresso!.split(' ')
    const total = ids.filter(id => concluidos.has(id)).length
    indicador.querySelector('[data-total]')!.textContent = String(total)
    const barra = indicador.querySelector('progress')
    if (barra) barra.value = total
  }
}

for (const controle of controles) {
  controle.addEventListener('change', () => {
    const estado = ler()
    if (controle.checked) estado.add(controle.value)
    else estado.delete(controle.value)
    if (!temporario) {
      try {
        localStorage.setItem(chave, JSON.stringify([...estado]))
      } catch {
        avisar()
      }
    }
    mostrar(estado)
  })
}
mostrar(ler())
window.addEventListener('pageshow', () => mostrar(ler()))
window.addEventListener('storage', evento => {
  if (evento.key === chave || evento.key === null) mostrar(ler())
})
