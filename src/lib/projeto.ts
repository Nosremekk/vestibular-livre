import projeto from '../../data/projeto.json' with { type: 'json' }
import pacote from '../../package.json' with { type: 'json' }

export function validarSite(valor: unknown) {
  if (valor === null) return null
  if (typeof valor === 'string' && /^https:\/\/[a-z0-9.-]+\/?$/.test(valor)) {
    const url = new URL(valor)
    if (url.origin === valor.replace(/\/$/, '') &&
        /\.[a-z][a-z0-9-]+$/.test(url.hostname) &&
        url.hostname.split('.').every(parte => /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(parte))) {
      return url.origin
    }
  }
  throw Error('Use uma origem HTTPS na raiz do domínio ou null em data/projeto.json')
}

export const site = validarSite(projeto.site)
export const versao = 'v' + pacote.version
