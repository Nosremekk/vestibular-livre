// Executar na raiz depois de gerar os PDFs e verificar o build.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { catalogo, exames } from '../src/lib/navegacao.ts'
import { site, versao } from '../src/lib/projeto.ts'

import integrais from '../data/integrais.json' with { type: 'json' }

const rotas = ['/', '/listas/']
for (const exame of exames) {
  rotas.push(exame.url)
  for (const disciplina of exame.disciplinas) {
    rotas.push(disciplina.url)
    for (const t of disciplina.itens) rotas.push(disciplina.url + t.id + '/')
  }
}
const esperados = new Set([
  '404.html', 'favicon.svg', 'robots.txt', ...rotas.map(r => r.slice(1) + 'index.html'),
  ...catalogo.listas.map(l => 'listas/' + l.id + '.pdf'),
])
for (const [id, ficha] of Object.entries(integrais as Record<string, { questoes: string[], ate: string, sha256: string }>)) {
  const lista = catalogo.listas.find(l => l.id === id)
  const nome = 'listas/' + id + '-integral.pdf'
  const validade = new Date(ficha.ate + 'T23:59:59.999Z')
  if (!(validade.getTime() >= Date.now()) || validade.toISOString().slice(0, 10) !== ficha.ate ||
      !lista || esperados.has(nome) || JSON.stringify(lista.questoes) !== JSON.stringify(ficha.questoes) ||
      createHash('sha256').update(readFileSync('dist/' + nome)).digest('hex') !== ficha.sha256) {
    throw Error('Lista integral sem aprovação correspondente: ' + id)
  }
  esperados.add(nome)
}
if (site) esperados.add('sitemap.xml')

const acervo = new Set(catalogo.materiais
  .filter(m => !/^https?:/i.test(m.endereco)).map(m => 'acervo/' + m.endereco))
const ler = (nome: string) => readFileSync('dist/' + nome, 'utf8')
const arquivos: string[] = []
if (!lstatSync('dist').isDirectory()) throw Error('Build ausente ou inseguro')
for (const nome of readdirSync('dist', { recursive: true, encoding: 'utf8' }).sort()) {
  const info = lstatSync('dist/' + nome)
  if (info.isDirectory()) continue
  const recurso = /^_astro\/[\w.-]+\.[\w-]{8}\.(js|css)$/.test(nome)
  if (!info.isFile() || !info.size || (!esperados.delete(nome) && !recurso)) {
    throw Error('Arquivo inesperado, vazio ou não regular em dist/' + nome)
  }
  arquivos.push(nome)
}
if (esperados.size) throw Error('Arquivos ausentes: ' + [...esperados].join(', '))

for (const rota of rotas) {
  const html = ler(rota.slice(1) + 'index.html')
  if (!html.includes(versao) || !html.includes('name="description"') ||
      (site ? !html.includes('rel="canonical" href="' + site + rota + '"') : html.includes('rel="canonical"'))) {
    throw Error('Metadados desatualizados em ' + rota)
  }
  if (/<style\b|<script(?![^>]*(?:src="\/_astro\/|type="application\/json"))/i.test(html)) {
    throw Error('Conteúdo incompatível com a política de segurança em ' + rota)
  }
  for (const [, url] of html.matchAll(/(?:href|src)="\/(?!\/)([^"#?]*)/g)) {
    const arquivo = !url || url.endsWith('/') ? url + 'index.html' : url
    if (!arquivos.includes(arquivo) && !acervo.has(arquivo)) throw Error('Referência ausente em ' + rota + ': ' + url)
  }
}
if (site) {
  const xml = ler('sitemap.xml')
  if (!ler('robots.txt').includes('Sitemap: ' + site + '/sitemap.xml') ||
      xml.match(/<loc>/g)?.length !== rotas.length ||
      !rotas.every(r => xml.includes('<loc>' + site + r + '</loc>'))) throw Error('Sitemap divergente')
}

const distribuir = process.argv.includes('--distribuir')
const commit = distribuir ? execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() : ''
const execucao = Number(process.env.GITHUB_RUN_NUMBER ?? 1)
if (distribuir && (!site || !Number.isSafeInteger(execucao) || execucao < 1 ||
    (process.env.GITHUB_SHA && process.env.GITHUB_SHA !== commit))) {
  throw Error('Origem pública, revisão ou execução inválida')
}
const pasta = distribuir ? 'output/distribuicao' : 'output'
const nome = 'vestibular-livre-' + (commit || versao) + '.tar.gz'
const destino = pasta + '/' + nome
mkdirSync(pasta, { recursive: true })
execFileSync('tar', ['--format=ustar', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner', '--mode=0644',
  '-czf', destino, '-C', 'dist', '--', ...arquivos])
const hash = createHash('sha256').update(readFileSync(destino)).digest('hex')
writeFileSync(destino + '.sha256', hash + '  ' + nome + '\n')
if (distribuir) {
  const manifesto = {
    formato: 1, commit, execucao, site, arquivo: nome, sha256: hash, bytes: lstatSync(destino).size,
  }
  writeFileSync(pasta + '/manifesto.json', JSON.stringify(manifesto, null, 2) + '\n')
}
console.log(destino, arquivos.length, 'arquivos públicos. SHA-256', hash)
