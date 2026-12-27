import assert from 'node:assert/strict'
import test from 'node:test'
import { validarSite } from '../src/lib/projeto.ts'

test('permite omitir o site oficial e normaliza a raiz HTTPS', () => {
  assert.equal(validarSite(null), null)
  assert.equal(validarSite('https://example.org/'), 'https://example.org')
  for (const site of ['http://example.org', 'https://example.org/pasta',
    'https://example.org?x', 'https://example.org#x', 'https://user@example.org', 'https://localhost', '']) {
    assert.throws(() => validarSite(site))
  }
})
