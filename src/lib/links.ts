// Usado tanto no HTML estático quanto nos links criados ao gerar uma lista.
export function novaAba(nome: string) {
  return {
    target: '_blank',
    rel: 'noopener noreferrer',
    title: 'Abre em nova aba',
    'aria-label': nome + ' (abre em nova aba)',
  }
}
