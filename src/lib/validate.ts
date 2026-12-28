import dados from '../../data/catalogo.json' with { type: 'json' }
import { coberturaDocumental, validar } from './catalogo.ts'

const catalogo = validar(dados)
console.log('Catálogo válido. Vestibulares:', catalogo.vestibulares.length)
for (const documento of catalogo.documentos) {
  for (const disciplina of catalogo.disciplinas) {
    const cobertura = coberturaDocumental(catalogo, documento.id, disciplina.id)
    if (cobertura.percentual === null) continue
    console.log(documento.id, disciplina.nome, cobertura.mapeados + '/' + cobertura.total,
      'objetos mapeados', cobertura.percentual.toFixed(2) + '%')
  }
}
