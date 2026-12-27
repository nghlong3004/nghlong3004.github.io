import assert from 'node:assert/strict'
import test from 'node:test'
import { registerHooks } from 'node:module'

const bridge = 'data:text/javascript,' + encodeURIComponent('export const useEffect=f=>globalThis.foldCleanup=f();export const useEffectEvent=f=>f')
const hooks = registerHooks({ resolve(specifier, context, next) {
  return next(context.parentURL?.endsWith('/hooks/useFoldGesture.ts') && specifier === 'react' ? bridge : specifier, context)
} })
const { useFoldGesture: runGestureFixture } = await import('../src/features/foldfolio/hooks/useFoldGesture.ts')
hooks.deregister()

function fixture(t) {
  const stage = new EventTarget()
  const timers = new Map()
  const page = Object.assign(new EventTarget(), {
    scrollY: 900,
    scrollTo({ top }) { page.scrollY = Math.round(top) },
    setTimeout(fn) { timers.set(fn, fn); return fn },
    clearTimeout(id) { timers.delete(id) },
  })
  const style = { overflow: '' }
  const before = { window: globalThis.window, document: globalThis.document }
  Object.assign(globalThis, { window: page, document: { body: { style } } })
  let count = 0
  const device = { contains: () => false }
  runGestureFixture({ current: stage }, { current: device }, { current: 0 }, { current: {} }, 900, () => { count++; page.scrollY = 0 })
  t.after(() => {
    globalThis.foldCleanup()
    delete globalThis.foldCleanup
    Object.assign(globalThis, before)
  })
  const send = (type, props = {}) => stage.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), props))
  const wheel = (deltaY, timeStamp) => {
    const event = Object.assign(new Event('wheel', { cancelable: true }), { deltaY, deltaMode: 0 })
    Object.defineProperty(event, 'timeStamp', { value: timeStamp })
    return stage.dispatchEvent(event)
  }
  return { page, style, device, send, wheel, count: () => count, timers,
    settle() { for (const fn of [...timers.keys()]) { timers.delete(fn); fn() } } }
}

test('momentum stops at the top, short pulls return, and a fresh long pull closes', t => {
  const f = fixture(t)
  f.page.scrollY = 1400
  assert.ok(f.wheel(-800, 0))
  f.page.scrollY = 600
  f.page.dispatchEvent(new Event('scroll'))
  assert.equal(f.page.scrollY, 900)
  assert.equal(f.wheel(-200, 65), false)
  assert.equal(f.page.scrollY, 900)
  f.wheel(-95, 400)
  assert.ok(f.page.scrollY < 900)
  f.settle()
  assert.equal(f.page.scrollY, 900)
  f.wheel(-100, 800)
  f.wheel(-90, 830)
  f.settle()
  assert.equal(f.count(), 1)
})

test('touch cancellation, modal scrolling and mouse-only outside shortcut', t => {
  const f = fixture(t)
  const touch = y => ({ touches: [{ clientY: y }] })
  f.send('touchstart', touch(150))
  f.send('touchmove', touch(300))
  f.send('touchcancel')
  assert.equal(f.page.scrollY, 900)
  f.style.overflow = 'hidden'
  assert.ok(f.wheel(-250, 500))
  f.style.overflow = ''
  f.send('pointerdown', { pointerType: 'touch' })
  f.send('dblclick')
  f.send('pointerdown', { pointerType: 'mouse' })
  f.device.contains = () => true
  f.send('dblclick')
  assert.equal(f.count(), 0)
  f.device.contains = () => false
  f.send('dblclick')
  assert.equal(f.count(), 1)
})

test('touch release commits a pull and cleanup cancels pending work', t => {
  const f = fixture(t)
  f.send('touchstart', { touches: [{ clientY: 200 }] })
  f.send('touchmove', { touches: [{ clientY: 350 }] })
  f.send('touchend')
  assert.equal(f.count(), 1)
  globalThis.foldCleanup()
  assert.equal(f.timers.size, 0)
  assert.ok(f.wheel(-300, 800))
})
