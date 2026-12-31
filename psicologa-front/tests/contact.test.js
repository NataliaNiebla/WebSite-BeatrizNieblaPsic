import test from 'node:test'
import assert from 'node:assert/strict'
import { whatsappUrl } from '../src/contact.js'

test('no habilita WhatsApp sin un número internacional válido', () => {
  for (const number of ['', '123', '+52 618 123 4567', '5212345678901234']) {
    assert.equal(whatsappUrl(number), null)
  }
})

test('crea un enlace con un mensaje genérico codificado', () => {
  const url = new URL(whatsappUrl('526181234567'))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/526181234567')
  assert.equal(url.searchParams.get('text'), 'Hola, me gustaría recibir información para agendar una sesión.')
})
