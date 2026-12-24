import dados from '../../data/catalogo.json' with { type: 'json' }
import { validar } from './catalogo.ts'

const catalogo = validar(dados)
console.log('Catálogo válido. Vestibulares:', catalogo.vestibulares.length)
