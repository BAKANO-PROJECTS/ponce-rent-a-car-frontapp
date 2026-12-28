import test from 'node:test'
import assert from 'node:assert/strict'
import { businessCallUrl, businessEmail, businessPhone, businessWhatsappUrl } from '../src/utils/phone.ts'

test('Los contactos vacíos o inválidos activan el respaldo de la marca', () => {
  for (const raw of [undefined, '', '  ', '123', 'abcde', '593123456789', 'tel:abcde', '+1 202 555 0100 ext. 5']) {
    assert.equal(businessPhone(raw), '')
    assert.equal(businessCallUrl(`tel:${raw}`), '')
  }
  for (const raw of ['', ' ', 'a@b', 'a@example.invalid?body=foo', 'a b@example.invalid']) {
    assert.equal(businessEmail(raw), '')
  }
})

test('Los números internacionales y correos válidos conservan el destino', () => {
  assert.equal(businessPhone(' +1 (202) 555-0100 '), '+12025550100')
  assert.equal(businessCallUrl('tel:12025550100'), 'tel:+12025550100')
  assert.equal(businessPhone('593990000000'), '+593990000000')
  assert.equal(businessEmail(' contact@example.invalid '), 'contact@example.invalid')
})

test('Solo se conserva el formato de WhatsApp que devuelve el API', () => {
  const url = 'https://wa.me/12025550100?text=Test%20%26%20code'
  assert.equal(businessWhatsappUrl(url), url)
  for (const raw of ['https://wa.me/123', 'https://wa.me/12025550100/extra', 'https://wa.me.evil.invalid/12025550100',
    'https://wa.me/12025550100abc', 'javascript:alert(1)', undefined]) {
    assert.equal(businessWhatsappUrl(raw), '')
  }
})
