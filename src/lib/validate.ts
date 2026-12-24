import dados from '../../data/catalogo.json' with { type: 'json' }
import { coberturaDocumental, validar } from './catalogo.ts'

const catalogo = validar(dados)
console.log('Catálogo válido. Vestibulares:', catalogo.vestibulares.length)
for (const documento of catalogo.documentos) {
  const { total, mapeados, percentual } = coberturaDocumental(catalogo, documento.id)
  if (percentual !== null) {
    console.log(documento.id, mapeados + '/' + total, 'objetos mapeados', percentual.toFixed(2) + '%')
  }
}
