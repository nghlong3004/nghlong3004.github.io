import assert from 'node:assert/strict'
import test from 'node:test'
import { registerHooks } from 'node:module'

const data = source => 'data:text/javascript,' + encodeURIComponent(source)
const bridges = {
  react: data('export const useRef=v=>({current:v});export const useState=f=>{const s=globalThis.__viewportTest;s.value=f();return [s.value,update=>{const next=update(s.value);if(next!==s.value)s.changes++;s.value=next}]}'),
  './useIsoLayoutEffect': data('export const useIsoLayoutEffect=f=>{globalThis.__viewportTest.effect=f}'),
}
const resolver = registerHooks({ resolve(specifier, context, next) {
  return next(context.parentURL?.endsWith('/hooks/useDeviceViewport.ts') && bridges[specifier]
    ? bridges[specifier] : specifier, context)
} })
const { useDeviceViewport } = await import('../src/features/foldfolio/hooks/useDeviceViewport.ts')
resolver.deregister()

function ViewportFixture({ touch = true, stableHeight = 660, width = 390, height = 820, canvas = false } = {}) {
  const originals = Object.fromEntries(['window', 'document', 'ResizeObserver', '__viewportTest'].map(key => [key, globalThis[key]]))
  const listeners = new Set(), mediaListeners = new Set(), nodes = new Set(), observers = []
  const state = { changes: 0 }, root = { offsetWidth: width }
  const media = { matches: touch,
    addEventListener(type, fn) { assert.equal(type, 'change'); mediaListeners.add(fn) },
    removeEventListener(type, fn) { mediaListeners.delete(fn) } }
  const window = { innerWidth: width, innerHeight: height, matchMedia: () => media,
    addEventListener(type, fn) { assert.equal(type, 'resize'); listeners.add(fn) },
    removeEventListener(type, fn) { listeners.delete(fn) } }
  const document = { body: { appendChild(node) { nodes.add(node) } },
    createElement() { return { style: {}, setAttribute() {},
      getBoundingClientRect: () => ({ height: stableHeight }), remove() { nodes.delete(this) } } } }
  class ResizeObserver {
    constructor(callback) { this.callback = callback; this.targets = new Set(); observers.push(this) }
    observe(node) { this.targets.add(node) }
    disconnect() { this.targets.clear() }
  }
  Object.assign(globalThis, { window, document, ResizeObserver, __viewportTest: state })
  useDeviceViewport({ current: root }, canvas)
  let cleanup = state.effect()
  return { state, nodes, observers, media, mediaListeners, listeners,
    resize(w, h, stable = stableHeight) {
      root.offsetWidth = window.innerWidth = w
      window.innerHeight = h
      stableHeight = stable
      for (const handler of listeners) handler()
    },
    replay() { cleanup(); cleanup = state.effect() },
    close() { cleanup(); Object.assign(globalThis, originals) },
  }
}

test('touch geometry starts at svh before paint, even when loaded with browser chrome hidden', () => {
  const f = ViewportFixture()
  try {
    assert.deepEqual(f.state.value, { w: 390, h: 660 })
    assert.equal(f.nodes.size, 1)
    const initial = f.state.value
    for (const h of [670, 710, 820, 900, 820, 660, 440, 300, 660]) f.resize(390, h)
    assert.equal(f.state.value, initial, 'toolbars and keyboards must not change scale or scroll distances, even beyond 110px')
    assert.equal(f.state.changes, 1)
    f.replay()
    assert.equal(f.nodes.size, 1, 'StrictMode replay must not leave duplicate probes')
    assert.equal(f.listeners.size, 1)
    assert.equal(f.mediaListeners.size, 1)
    assert.equal(f.state.value, initial)
  } finally { f.close() }
  assert.equal(f.nodes.size, 0)
  assert.equal(f.listeners.size, 0)
  assert.equal(f.mediaListeners.size, 0)
  assert.ok(f.observers.every(observer => observer.targets.size === 0))
})

test('rotation and container resizing update touch geometry without following landscape toolbars', () => {
  const f = ViewportFixture()
  try {
    f.resize(844, 390, 320)
    assert.deepEqual(f.state.value, { w: 844, h: 320 })
    const landscape = f.state.value
    f.resize(844, 510)
    assert.equal(f.state.value, landscape)
    f.resize(700, 510)
    assert.deepEqual(f.state.value, { w: 700, h: 320 })
    f.resize(390, 820, 660)
    assert.deepEqual(f.state.value, { w: 390, h: 660 })
  } finally { f.close() }
})

test('desktop resizes remain live, including narrow windows and input-device changes', () => {
  const f = ViewportFixture({ touch: false })
  try {
    f.resize(390, 880)
    assert.deepEqual(f.state.value, { w: 390, h: 880 })
    f.media.matches = true
    for (const handler of f.mediaListeners) handler()
    assert.deepEqual(f.state.value, { w: 390, h: 660 })
  } finally { f.close() }
})

test('legacy touch fallback locks height until width changes and survives replay', () => {
  const f = ViewportFixture({ stableHeight: 0 })
  try {
    f.resize(390, 1020)
    assert.deepEqual(f.state.value, { w: 390, h: 820 })
    f.replay()
    assert.deepEqual(f.state.value, { w: 390, h: 820 })
    f.resize(820, 390)
    assert.deepEqual(f.state.value, { w: 820, h: 390 })
    f.resize(820, 560)
    assert.deepEqual(f.state.value, { w: 820, h: 390 })
  } finally { f.close() }
})

test('Framer canvas retains its fixed 820px height without mounting a probe', () => {
  const f = ViewportFixture({ canvas: true })
  try {
    assert.equal(f.nodes.size, 0)
    f.resize(900, 400, 300)
    assert.deepEqual(f.state.value, { w: 900, h: 820 })
  } finally { f.close() }
})
