import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { createElement, Children, isValidElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { transformWithOxc } from 'vite'

// Transform only the two TSX modules in memory: no Vite server or browser.
const transformed = new Map()
for (const path of ['components/renderDevice.tsx', 'components/Slot.tsx']) {
  const url = new URL(`../src/features/foldfolio/${path}`, import.meta.url)
  transformed.set(url.href, (await transformWithOxc(readFileSync(url, 'utf8'), url.pathname)).code)
}
const resolver = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.includes('/features/foldfolio/') && specifier.startsWith('.')) {
      return next(specifier + (specifier === './Slot' ? '.tsx' : '.ts'), context)
    }
    return next(specifier, context)
  },
  load(url, context, next) {
    return transformed.has(url) ? { format: 'module', source: transformed.get(url), shortCircuit: true } : next(url, context)
  },
})
const { renderDevice } = await import('../src/features/foldfolio/components/renderDevice.tsx')
const { createFrameRenderer } = await import('../src/features/foldfolio/engine/createFrameRenderer.ts')
resolver.deregister()

const logo = { src: '/normal.png', srcOnDark: '/on-dark.png', label: 'Currently working at VinFast' }
const age = { batteryText: '21', batteryLabel: 'Age 21 — not device battery level' }
const refs = new Proxy({}, { get: () => ({ current: null }) })
function render(status = {}, port = false, mode = 'open', interactive = true, signalLevel = 3, wifiLevel = 3) {
  return renderDevice({
    G: { W: 976, H: 660, f: 5, bz: 4, R: 22 }, b: 9, F: ['#aaa', '#bbb', '#ccc', '#ddd'],
    status: { show: true, tone: 'auto', ...age, ...status }, port, clock: '12:34', R: refs,
    halfW: 479, halfH: 642, Ws: 958, mode, measureRef: { current: null }, screenNode: null,
    screenInteractiveNode: interactive ? createElement('div', null, 'canonical') : null,
    land: !port, inner: () => '0', screenColor: '#fff', coverNode: null, rootRef: { current: null },
    live: { current: { k: 0 } }, geo: { current: {} }, callNode: null, cRight: '0', cLeaf: '0',
    hingeBleed: 1, cAll: '0', Ro: 22, Hs: 642, navNode: null, screenOverlayNode: null, signalLevel, wifiLevel,
  }).device
}
function elements(node, predicate) {
  if (!isValidElement(node)) return []
  return [...(predicate(node) ? [node] : []), ...Children.toArray(node.props.children).flatMap(child => elements(child, predicate))]
}
const marked = (node, key) => elements(node, el => el.props[key] !== undefined)

test('optional employer API stays generic and leaves clock/signal/fallback intact', () => {
  const types = readFileSync(new URL('../src/features/foldfolio/types.ts', import.meta.url), 'utf8')
  assert.match(types, /employerLogo\?: \{ src: string; srcOnDark\?: string; label: string \}/)
  const device = render({ batteryText: undefined })
  const html = renderToStaticMarkup(device)
  assert.equal(marked(device, 'data-ff-employer').length, 0)
  assert.equal(marked(device, 'data-ff-battery').length, 0)
  assert.match(html, /12:34/)
  assert.match(html, /width="25" height="12" viewBox="0 0 25 12"/)
  const signal = marked(device, 'data-ff-signal')[0]
  const bars = Children.toArray(signal.props.children)
  assert.equal(bars.length, 5)
  assert.deepEqual(bars.map(bar => bar.props.style.opacity), [1, 1, 1, .22, .22])
})

test('logo→Wi-Fi→signal→age stays in the last-child group across hardware and canonical copies', () => {
  for (const port of [false, true]) for (const mode of ['fold', 'open']) for (const interactive of [false, true]) {
    const device = render({ employerLogo: logo }, port, mode, interactive)
    const groups = elements(device, el => Children.toArray(el.props.children).some(child => isValidElement(child) && child.props['data-ff-employer'] !== undefined))
    assert.ok(groups.length > 0)
    for (const group of groups) {
      const [employer, network, signal, battery] = Children.toArray(group.props.children)
      assert.equal(group.props.style.gap, 6)
      assert.equal(employer.props['aria-label'], logo.label)
      assert.equal(employer.props.role, 'img')
      assert.equal(employer.props.style.width, 22)
      assert.equal(employer.props.style.height, 22)
      assert.equal(signal.props['data-ff-signal'], '')
      assert.equal(network.props['data-ff-wifi'], '')
      assert.equal(network.props['aria-hidden'], 'true')
      assert.equal(battery.props['aria-label'], age.batteryLabel)
      assert.equal(battery.props.width, '30')
      assert.equal(battery.props.height, '14')
      const rects = elements(battery, el => el.type === 'rect')
      assert.equal(rects.length, 2, 'outline and terminal only, no charge fill')
      assert.equal(rects[0].props.fill, 'none')
      assert.equal(rects[1].props.x, '28')
      const text = elements(battery, el => el.type === 'text')[0]
      assert.equal(text.props.children, '21')
      assert.equal(text.props.fill, 'currentColor')
      const parent = elements(device, el => Children.toArray(el.props.children).some(child => child.props === group.props))[0]
      assert.equal(Children.toArray(parent.props.children).at(-1).props, group.props)
    }
  }
  assert.equal(marked(render({ show: false, employerLogo: logo }), 'data-ff-employer').length, 0)
})

test('all status copies preserve independently supplied cellular and Wi-Fi levels', () => {
  for (const port of [false, true]) for (const mode of ['fold', 'open']) for (const interactive of [false, true]) {
    for (const level of [2, 3, 4, 5]) for (const wifiLevel of [2, 3, 4, 5]) {
      const device = render({ employerLogo: logo }, port, mode, interactive, level, wifiLevel)
      const signals = marked(device, 'data-ff-signal')
      const wifi = marked(device, 'data-ff-wifi')
      assert.ok(signals.length > 0)
      assert.equal(signals.length, wifi.length)
      for (const signal of signals) {
        const bars = Children.toArray(signal.props.children)
        assert.deepEqual(bars.map(bar => bar.props.style.opacity), Array.from({ length: 5 }, (_, i) => i < level ? 1 : .22))
        assert.ok(bars.every(bar => bar.props.style.transition === 'opacity .45s ease'))
        assert.equal(signal.props['aria-hidden'], 'true')
      }
      for (const icon of wifi) {
        const arcs = elements(icon, el => el.type === 'path')
        assert.deepEqual(arcs.map(arc => arc.props.style.opacity), [3, 4, 5].map(threshold => wifiLevel >= threshold ? 1 : .22))
        assert.ok(arcs.every(arc => arc.props.style.transition === 'opacity .45s ease' && arc.props.stroke === 'currentColor'))
        assert.equal(elements(icon, el => el.type === 'circle').length, 1)
        assert.equal(icon.props['aria-hidden'], 'true')
        assert.equal(icon.props.role, undefined, 'decorative, not a real connectivity announcement')
      }
      assert.doesNotMatch(renderToStaticMarkup(device), /5G/)
    }
  }
  const source = readFileSync(new URL('../src/features/foldfolio/components/renderDevice.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /setTimeout|setInterval|Math\.random|useSignalLevel|navigator\./)
  const controller = readFileSync(new URL('../src/features/foldfolio/FoldfolioDevice.tsx', import.meta.url), 'utf8')
  assert.equal((controller.match(/useSignalLevel\(status.show && !isCanvas, (?:2000|5000)\)/g) || []).length, 2)
})

test('fixed common rows and centered painted geometry survive orientation, level and copy changes', () => {
  for (const port of [false, true]) for (const mode of ['fold', 'open']) for (const interactive of [false, true]) {
    for (const level of [2, 3, 4, 5]) {
      const device = render({ employerLogo: logo }, port, mode, interactive, level)
      const rows = [...marked(device, 'data-ff-status-time'), ...marked(device, 'data-ff-status-right')]
      for (const row of rows) {
        assert.equal(row.props.style.height, 22)
        assert.equal(row.props.style.alignItems, 'center')
        assert.equal(row.props.style.flexShrink, 0)
        const parent = elements(device, el => Children.toArray(el.props.children).some(child => child.props === row.props))[0]
        assert.equal(parent.props.style.height, port ? 36 : 40)
        assert.equal(parent.props.style.alignItems, 'center')
        if (parent.props.ref) {
          assert.equal(parent.props.style.visibility, mode === 'fold' ? 'hidden' : undefined)
          assert.equal(parent.props['aria-hidden'], mode === 'fold')
        } else {
          assert.equal(parent.props['aria-hidden'], interactive ? true : undefined)
        }
      }
      for (const signal of marked(device, 'data-ff-signal')) {
        assert.equal(signal.props.height, '14')
        assert.equal(signal.props.viewBox, '0 0 21 14')
        const bars = Children.toArray(signal.props.children)
        const left = Math.min(...bars.map(bar => bar.props.x))
        const right = Math.max(...bars.map(bar => bar.props.x + Number(bar.props.width)))
        const top = Math.min(...bars.map(bar => bar.props.y))
        const bottom = Math.max(...bars.map(bar => bar.props.y + bar.props.height))
        assert.equal((left + right) / 2, 10.5)
        assert.equal((top + bottom) / 2, 7)
      }
      for (const wifi of marked(device, 'data-ff-wifi')) {
        assert.equal(wifi.props.width, '18')
        assert.equal(wifi.props.height, '14')
        assert.equal(wifi.props.viewBox, '0 0 18 14')
        // Symmetric quadratic arcs: extrema at t=.5, plus half the round stroke.
        const arcs = elements(wifi, el => el.type === 'path')
        const tops = arcs.map(arc => {
          const [x1, y1, cx, cy, x2, y2] = arc.props.d.match(/-?\d+(?:\.\d+)?/g).map(Number)
          assert.equal((x1 + x2) / 2, cx)
          assert.equal(cx, 9)
          assert.equal(y1, y2)
          return (y1 + 2 * cy + y2) / 4 - Number(arc.props.strokeWidth) / 2
        })
        const dot = elements(wifi, el => el.type === 'circle')[0]
        const top = Math.min(...tops)
        const bottom = Number(dot.props.cy) + Number(dot.props.r)
        assert.equal(top, .75)
        assert.equal(bottom, 13.25)
        assert.equal((top + bottom) / 2, 7)
      }
    }
  }
})

test('fixed tint and missing dark variant have deterministic initial image presentation', () => {
  for (const [tone, expected] of [['dark', ['block', 'none']], ['light', ['none', 'block']],
    ['auto', ['var(--ffsb-logo-normal, none)', 'var(--ffsb-logo-on-dark, block)']]]) {
    const employer = marked(render({ tone, employerLogo: logo }), 'data-ff-employer')[0]
    const images = elements(employer, el => el.type === 'img')
    assert.deepEqual(images.map(image => image.props.src), [logo.src, logo.srcOnDark])
    assert.deepEqual(images.map(image => image.props.style.display), expected)
    for (const image of images) {
      assert.equal(image.props.width, '22')
      assert.equal(image.props.height, '22')
      assert.equal(image.props.alt, '')
      assert.equal(image.props['aria-hidden'], 'true')
      assert.equal(image.props.style.objectFit, 'contain')
    }
  }
  const employer = marked(render({ employerLogo: { src: logo.src, label: logo.label } }), 'data-ff-employer')[0]
  const images = elements(employer, el => el.type === 'img')
  assert.equal(images.length, 1)
  assert.equal(images[0].props.style.display, 'block')
})

test('battery fill follows the supplied fraction and leaves the age accessible', () => {
  for (const [batteryLevel, fraction] of [[.21, .21], [1.5, 1], [-.1, 0], [NaN, 0]]) {
    for (const battery of marked(render({ batteryLevel }), 'data-ff-battery')) {
      const fill = marked(battery, 'data-ff-battery-fill')
      assert.equal(fill[0]?.props.width ?? 0, 23 * fraction)
      assert.equal(battery.props['aria-label'], age.batteryLabel)
    }
  }
})

test('age remains caller-owned localized content without a supplied level', () => {
  for (const [batteryText, batteryLabel] of [['21', '21 tuổi — không phải mức pin thiết bị'],
    ['22', 'Age 22 — not device battery level']]) {
    const battery = marked(render({ batteryText, batteryLabel }), 'data-ff-battery')[0]
    assert.equal(battery.props['aria-label'], batteryLabel)
    assert.equal(elements(battery, el => el.type === 'text')[0].props.children, batteryText)
    const html = renderToStaticMarkup(battery)
    assert.doesNotMatch(html, /%|<path|charging|yellow|green/)
  }
  const source = readFileSync(new URL('../src/features/foldfolio/components/renderDevice.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /getBattery|navigator\.connection|from ["'][^"']*(?:portfolio|app)\//)
})

test('real frame renderer resolves logo variables from right-side luminance, including split surfaces', () => {
  const style = () => ({ setProperty(name, value) { this[name] = value } })
  const bars = ['left', 'right', 'all'].map(part => ({ dataset: { ffsb: part }, style: style(), lastElementChild: { style: style() } }))
  const g = { G: { W: 976, H: 660 }, port: false, mode: 'open', s: 1, innerMax: 100, scene: 'none' }
  const live = { current: { k: 0, inner: 0, tint: '', bars: null } }
  const tintMap = { current: [{ top: 0, lum: .1, lumR: .9 }] }
  const frame = createFrameRenderer({ geo: { current: g }, motion: { float: false }, live, S() {}, R: refs,
    motionTick: { current() {} }, sceneList: () => [], sat: { current: {} }, glowCur: { current: '' },
    glowFlip: { current: 0 }, drawGlow() {}, status: { tone: 'auto' }, tintMap, imgLum: { current: {} },
    rootRef: { current: { querySelectorAll: () => bars } },
  })
  const assertVariant = (target, normal, dark) => {
    assert.equal(target.style['--ffsb-logo-normal'], normal)
    assert.equal(target.style['--ffsb-logo-on-dark'], dark)
  }
  frame(0, 0)
  assertVariant(bars[0], 'none', 'block')
  assertVariant(bars[1], 'block', 'none')
  assertVariant(bars[2], 'none', 'block')
  assertVariant(bars[2].lastElementChild, 'block', 'none')
  tintMap.current[0] = { top: 0, lum: .9, lumR: .1 }
  frame(0, 16)
  assertVariant(bars[2].lastElementChild, 'none', 'block')
  // Geometry redraw resets the existing tint cache; React may retain status DOM.
  g.port = true
  live.current.tint = ''
  frame(0, 32)
  assertVariant(bars[2], 'block', 'none')
  assertVariant(bars[2].lastElementChild, 'block', 'none')
  assert.equal(bars[2].lastElementChild.style.color, '#111')
  g.port = false
  live.current.tint = ''
  frame(0, 48)
  assertVariant(bars[2].lastElementChild, 'none', 'block')
})
