import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import ts from 'typescript'
import * as vue from 'vue'

// Solo se cargan los dos módulos de estado. El transporte se sustituye antes de ejecutarlos.
function load(name, modules) {
  const source = readFileSync(new URL(`../src/composables/${name}.ts`, import.meta.url), 'utf8')
  const code = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText
  const exports = {}
  new Function('require', 'exports', code)((id) => {
    if (!Object.hasOwn(modules, id)) throw new Error(`Importación no prevista: ${id}`)
    return modules[id]
  }, exports)
  return exports
}

function memory() {
  const values = new Map()
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
}

function setup(t, send, local = memory(), session = memory()) {
  const listeners = {}
  const window = { addEventListener: (key, fn) => { listeners[key] = fn } }
  const original = new Map()
  for (const [key, value] of Object.entries({ window, localStorage: local, sessionStorage: session })) {
    original.set(key, globalThis[key])
    globalThis[key] = value
  }
  t.after(() => {
    for (const [key, value] of original) {
      if (value === undefined) delete globalThis[key]
      else globalThis[key] = value
    }
  })
  const consent = load('useConsent', { vue })
  const sync = load('useConsentSync', {
    vue, './useConsent': consent, '@/services/public.service': { publicService: { revokeConsent: send } },
  })
  sync.startConsentSync()
  return { ...consent, ...sync, local, session, listeners }
}

const all = { analytics: true, marketing: true }
const tick = () => new Promise(resolve => setImmediate(resolve))

test('La retirada parcial se aplica a ambos sujetos y una nueva aceptación no la deshace', async t => {
  const send = t.mock.fn(async () => {})
  const app = setup(t, send)
  app.setConsent(all)
  app.rememberConsentTarget('reservation', 'R', 'demo')
  app.rememberConsentTarget('lead', 'L', 'demo')
  app.setConsent({ analytics: true, marketing: false })
  await tick()
  assert.deepEqual(send.mock.calls.map(c => c.arguments[3]), [{ marketing: false }, { marketing: false }])
  app.setConsent(all)
  app.setConsent({ analytics: false, marketing: true })
  await tick()
  assert.deepEqual(send.mock.calls.slice(2).map(c => c.arguments[3]), [{ analytics: false }, { analytics: false }])
  assert.equal(app.useConsentSync().pending.value, false)
  assert.ok(!app.local.getItem('ponce_consent').includes('demo'))
})

test('La respuesta tardía del alta conserva la retirada aun si se volvió a aceptar', async t => {
  const send = t.mock.fn(async () => {})
  const app = setup(t, send)
  app.setConsent(all)
  const stamp = app.withdrawalStamp()
  app.setConsent({ analytics: false, marketing: true })
  app.setConsent(all)
  app.rememberConsentTarget('lead', 'L', 'demo', stamp)
  app.rememberConsentTarget('reservation', 'R', 'demo', app.withdrawalStamp())
  await tick()
  assert.equal(send.mock.callCount(), 1)
  assert.deepEqual(send.mock.calls[0].arguments, ['lead', 'L', 'demo', { analytics: false }])
})

test('Un segundo retiro durante el primero no se pierde al recibir la primera respuesta', async t => {
  let release
  const first = new Promise(resolve => { release = resolve })
  const send = t.mock.fn(() => first)
  const app = setup(t, send)
  app.setConsent(all)
  app.rememberConsentTarget('reservation', 'R', 'demo')
  app.setConsent({ analytics: true, marketing: false })
  app.setConsent({ analytics: false, marketing: false })
  assert.equal(send.mock.callCount(), 1)
  release()
  await tick()
  assert.deepEqual(send.mock.calls.map(c => c.arguments[3]), [{ marketing: false }, { analytics: false }])
  assert.equal(app.useConsentSync().pending.value, false)
})

test('La pestaña recupera retiros pendientes tras un fallo y una recarga', async t => {
  const send = t.mock.fn(async () => { throw Error('offline') })
  const app = setup(t, send)
  app.setConsent(all)
  app.rememberConsentTarget('lead', 'L', 'demo')
  app.setConsent({ analytics: false, marketing: false })
  await tick()
  assert.equal(app.useConsentSync().failed.value, true)
  assert.equal(app.useConsentSync().pending.value, true)
  const retry = t.mock.fn(async () => {})
  const reloaded = setup(t, retry, app.local, app.session)
  await tick()
  assert.deepEqual(retry.mock.calls[0].arguments[3], { analytics: false, marketing: false })
  reloaded.listeners.online()
  await tick()
  assert.equal(retry.mock.callCount(), 1)
  assert.equal(reloaded.useConsentSync().pending.value, false)
})

test('El cambio desde otra pestaña retira solo la categoría indicada', async t => {
  const send = t.mock.fn(async () => {})
  const app = setup(t, send)
  app.setConsent(all)
  app.rememberConsentTarget('lead', 'L', 'demo')
  app.local.setItem('ponce_consent', JSON.stringify({
    v: 2, analytics: true, marketing: false, withdrawals: { analytics: '', marketing: 'otro' },
  }))
  app.listeners.storage({ key: 'ponce_consent' })
  await tick()
  assert.deepEqual(send.mock.calls[0].arguments[3], { marketing: false })
})

test('Una nueva aceptación no recupera clics ni cookies de marketing de la llegada revocada', t => {
  const app = setup(t, async () => {})
  const oldLocation = globalThis.location
  const oldDocument = globalThis.document
  globalThis.location = new URL('https://example.invalid/?gclid=demo&fbclid=demo')
  globalThis.document = { cookie: '_fbp=sample; _fbc=sample', referrer: '' }
  t.after(() => {
    globalThis.location = oldLocation
    globalThis.document = oldDocument
  })
  app.setConsent(all)
  const campaign = load('campaign', {
    vue, './useConsent': app, '@/services/httpBase': { resolveApiBaseUrl: () => assert.fail() },
  })
  campaign.captureAttribution()
  assert.equal(campaign.getAttribution().gclid, 'demo')
  app.setConsent({ analytics: true, marketing: false })
  campaign.captureAttribution()
  app.setConsent(all)
  campaign.captureAttribution()
  const current = campaign.getAttribution()
  assert.equal(current.marketingConsent, 'granted')
  for (const key of ['gclid', 'fbclid', 'fbp', 'fbc']) assert.ok(!current[key])
})
