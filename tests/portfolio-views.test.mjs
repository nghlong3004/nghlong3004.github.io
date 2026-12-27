import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { Children, createElement, isValidElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import * as navigationHelpers from '../src/features/portfolio/lib/navigation.ts'
const { resolvePortfolioDestination } = navigationHelpers

test('resolved repeat targets are inert only while open and without a drawer change', () => {
  assert.equal(typeof navigationHelpers.isPortfolioNavigationNoop, 'function')
  const { isPortfolioNavigationNoop } = navigationHelpers
  const root = { view: 'work', open: true }
  assert.equal(isPortfolioNavigationNoop(root, resolvePortfolioDestination('experience'), null), true)
  assert.equal(isPortfolioNavigationNoop(root, resolvePortfolioDestination('work'), null), true)
  assert.equal(isPortfolioNavigationNoop({ ...root, open: false }, resolvePortfolioDestination('work'), null), false)
  assert.equal(isPortfolioNavigationNoop(root, resolvePortfolioDestination('job-current'), null), false)
  assert.equal(isPortfolioNavigationNoop({ ...root, target: 'job-current' }, resolvePortfolioDestination('job-current'), null), true)
  assert.equal(isPortfolioNavigationNoop({ ...root, target: 'job-current' }, resolvePortfolioDestination('work'), null), false)
  const project = resolvePortfolioDestination('project-vinqa')
  assert.equal(isPortfolioNavigationNoop({ view: 'projects', target: project.target, open: true }, project, null), false)
  assert.equal(isPortfolioNavigationNoop({ view: 'projects', target: project.target, open: true }, project, 'vinqa'), true)
  assert.equal(isPortfolioNavigationNoop({ view: 'projects', target: project.target, open: true }, resolvePortfolioDestination('project-other'), 'vinqa'), false)
  assert.equal(isPortfolioNavigationNoop({ view: 'projects', open: true }, resolvePortfolioDestination('projects'), 'vinqa'), true)
})

test('navigation resolves genuine views and optional deep targets, not cross-view anchors', () => {
  assert.deepEqual(resolvePortfolioDestination('intro'), { view: 'home' })
  assert.deepEqual(resolvePortfolioDestination('home'), { view: 'home' })
  assert.deepEqual(resolvePortfolioDestination('about'), { view: 'about' })
  assert.deepEqual(resolvePortfolioDestination('work'), { view: 'work' })
  assert.deepEqual(resolvePortfolioDestination('projects'), { view: 'projects' })
  assert.deepEqual(resolvePortfolioDestination('experience'), { view: 'work' })
  assert.deepEqual(resolvePortfolioDestination('contact'), { view: 'contact' })
  assert.deepEqual(resolvePortfolioDestination('job-current'), { view: 'work', target: 'job-current' })
  assert.deepEqual(resolvePortfolioDestination('project-vinqa'), { view: 'projects', target: 'project-vinqa', project: 'vinqa' })
  assert.deepEqual(resolvePortfolioDestination('project-'), { view: 'home' })
  assert.deepEqual(resolvePortfolioDestination('unrecognized'), { view: 'home' })
})

test('App navigation selects notifications, clears selection only when leaving, and returns Home', () => {
  const source = readFileSync(new URL('../src/app/App.tsx', import.meta.url), 'utf8')
  const body = source.match(/const navigate = \(destination: string\) => \{([\s\S]*?)\n  \}/)[1]
  let navigation = { view: 'projects', revision: 2, entryRevision: 1, open: true }, selected = 'vinqa', cancelled = 0
  const navigate = (destination, scrollY = 800) => new Function('notify', 'data', 'destination', 'window', 'entryFrame', 'resolvePortfolioDestination', 'isPortfolioNavigationNoop', 'navigation', 'expandedProject', 'setExpandedProject', 'setNavigation', body)(
    () => {}, { projects: [] }, destination, { scrollY, cancelAnimationFrame() { cancelled++ } }, { current: 0 }, resolvePortfolioDestination, navigationHelpers.isPortfolioNavigationNoop, navigation, selected,
    value => { selected = value }, update => { navigation = update(navigation) },
  )
  navigate('projects')
  assert.equal(selected, 'vinqa')
  assert.equal(cancelled, 0, 'same root must not cancel an ongoing frame')
  assert.equal(navigation.revision, 2, 'same root must not remount the screen')
  assert.equal(navigation.entryRevision, 1, 'same root must not replay the entry')
  navigate('work')
  assert.equal(selected, null)
  assert.equal(navigation.entryRevision, 2, 'an already-open different view arms entry')
  navigate('project-vinqa')
  assert.equal(selected, 'vinqa')
  assert.deepEqual(navigation, { view: 'projects', target: 'project-vinqa', revision: 4, entryRevision: 3, open: true })
  navigate('job-current')
  assert.equal(selected, null)
  assert.equal(navigation.view, 'work')
  assert.equal(navigation.entryRevision, 4)
  navigate('job-current')
  assert.equal(navigation.entryRevision, 4, 'repeat target stays inert')
  navigate('work')
  assert.equal(navigation.entryRevision, 4, 'same-view changed target remains real navigation without aperture')
  navigation = { ...navigation, view: 'home', open: false }
  navigate('about')
  assert.equal(navigation.entryRevision, 4, 'initial fold/open selection does not arm aperture')
  assert.ok(source.includes("({ view: 'home', revision: 0, entryRevision: 0, open: false })"))
  assert.match(source, /const returnToEntry[\s\S]*?setExpandedProject\(null\)[\s\S]*?view: 'home'/)
  const previousRevision = navigation.revision
  navigate('about', 0)
  assert.equal(navigation.revision, previousRevision + 1, 'scrolling back to the cover allows reopening the same view')
  assert.ok(source.includes("setLanguage(vi ? 'en' : 'vi')"))
  assert.ok(source.includes('onLanguage={changeLanguage}'))
  const nav = source.slice(source.indexOf('nav={<nav'))
  assert.deepEqual([...nav.matchAll(/\['(home|work|projects|about|experience|contact)',/g)].map(match => match[1]), ['home', 'about', 'projects', 'work', 'contact'])
  for (const prop of ['contactDraft={contactDraft}', 'onContactDraftChange={changeContactDraft}', 'contactValidation={contactValidation}', 'onContactValidationChange={setContactValidation}']) assert.ok(source.includes(prop))
  assert.doesNotMatch(source, /workFilter|setWorkFilter|onWorkFilterChange/)
  for (const prop of ['screenInteractive={screen}', 'screenInteractivePortrait={screenPortrait}', 'ref={deviceRef}', 'onContactFocusField={focusContactField}']) assert.ok(source.includes(prop))
  assert.equal((source.match(/<TechnologyLoopProvider motion=\{motion\}>/g) || []).length, 1)
  assert.match(source, /deviceRef.current\?\.focusScreenElement\(element\)/)
  assert.doesNotMatch(source, /portfolio-brand|primary-logo-transparent-graphite\.svg/, 'no floating corner logo')
})

test('shared CSS primitives expose the editorial frame and transparent notification image backing', () => {
  const css = readFileSync(new URL('../src/features/portfolio/styles/portfolio.css', import.meta.url), 'utf8')
  for (const name of ['pf-page', 'pf-header', 'pf-section', 'pf-action', 'pf-metrics']) assert.ok(css.includes(`.${name}`))
  assert.match(css, /--pf-padding: 32px/)
  assert.match(css, /--pf-padding: 24px/)
  assert.match(css, /\.portfolio-notification__app \{[^}]*background: transparent/)
  assert.match(css, /\.portfolio-notification \{[^}]*background: rgba\(255,255,255,\.72\)/)
  assert.doesNotMatch(css, /portfolio-view-open|portfolio-screen--launch\s*\{[^}]*animation:/)
})

test('shared authored typography uses Alumni Sans and Geist only', () => {
  const files = ['portfolio', 'home', 'about', 'contact', 'technology-loop', 'project-overlay']
  for (const file of files) {
    const css = readFileSync(new URL(`../src/features/portfolio/styles/${file}.css`, import.meta.url), 'utf8')
    assert.doesNotMatch(css, /Geist Mono|pf-mono|geist-mono-medium/, file)
  }
  const global = readFileSync(new URL('../src/app/styles/globals.css', import.meta.url), 'utf8')
  assert.match(global, /font-family:\s*'Geist'/)
})

test('cover has one employer fact/action per copy and no project notification in VI/EN', async () => {
  const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { PortfolioCover } = await server.ssrLoadModule('/src/features/portfolio/components/PortfolioCover.tsx')
    const { portfolio } = await server.ssrLoadModule('/src/features/portfolio/data/portfolio.ts')
    const { QuickView } = await server.ssrLoadModule('/src/features/portfolio/components/QuickView.tsx')
    const buttons = node => !isValidElement(node) ? [] : [
      ...(node.type === 'button' ? [node] : []),
      ...Children.toArray(node.props.children).flatMap(buttons),
    ]
    for (const language of ['vi', 'en']) for (const compact of [false, true]) {
      const data = portfolio[language], current = data.experience.find(job => job.current)
      if (!compact) {
        const quick = renderToStaticMarkup(createElement(QuickView, { data, onExit() {}, onLanguage() {} }))
        assert.ok(quick.includes(data.profile.name) && quick.includes(data.profile.email))
        assert.equal((quick.match(/<details>/g) ?? []).length, data.projects.length)
        assert.doesNotMatch(quick, /<canvas|data-ff-section|portfolio-cover/)
      }
      const destinations = []
      const cover = PortfolioCover({ data, time: '12:34', date: new Date('2026-12-27T05:34:00Z'), compact, onNavigate: destination => destinations.push(destination) })
      const html = renderToStaticMarkup(cover)
      assert.equal(html.split(current.role).length - 1, 1, `${language}/${compact}: one employer disclosure per cover`)
      assert.ok(html.includes(data.profile.displayName) && html.includes('cover-date'))
      assert.ok(html.includes(language === 'vi' ? 'Xem nhanh' : 'Quick view'))
      assert.ok(html.includes(data.profile.role))
      assert.ok(!html.includes('portfolio-cover__status'))
      const cards = buttons(cover).filter(button => button.props.className === 'portfolio-notification')
      cards[0].props.onClick()
      const note = buttons(cover).find(button => button.props.className?.includes('portfolio-note'))
      note.props.onClick()
      assert.equal(cards.length, 1)
      assert.ok(html.includes(language === 'vi' ? 'Mình là Long' : 'Hi, I’m Long'))
      assert.ok(data.projects.every(item => !html.includes(item.title)))
      assert.deepEqual(destinations, ['job-current', 'about'])
      assert.match(html, /<button type="button" class="portfolio-notification"/)
    }
  } finally { await server.close() }
})

test('actual VI/EN view markup contains only the active destination and its approved groups', async () => {
  const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { PortfolioScreen } = await server.ssrLoadModule('/src/features/portfolio/components/PortfolioScreen.tsx')
    const { portfolio } = await server.ssrLoadModule('/src/features/portfolio/data/portfolio.ts')
    const { PortfolioCover } = await server.ssrLoadModule('/src/features/portfolio/components/PortfolioCover.tsx')
    const { PortfolioContact } = await server.ssrLoadModule('/src/features/portfolio/components/PortfolioContact.tsx')
    const groups = { home: ['intro', 'projects', 'employment'], about: ['intro', 'tools'], work: ['experience'], projects: ['projects'], contact: ['contact'] }
    for (const language of ['vi', 'en']) for (const [view, sections] of Object.entries(groups)) {
      const html = renderToStaticMarkup(createElement(PortfolioScreen, { data: portfolio[language], view, launch: true, expandedProject: 'vinqa', onToggle() {}, onNavigate() {}, workFilter: 'all', onWorkFilterChange() {}, contactDraft: { name: '', email: '', message: '' }, onContactDraftChange() {}, contactValidation: { touched: {}, submitted: false }, onContactValidationChange() {} }))
      assert.ok(html.includes(`data-portfolio-view="${view}"`))
      assert.ok(html.includes('data-ff-motion="composition"'))
      assert.ok(html.includes('data-ff-section="view-root"'))
      for (const key of Object.values(groups).flat()) assert.equal(html.includes(`data-ff-section="${key}"`), sections.includes(key), `${language}/${view}/${key}`)
      assert.equal(html.includes('data-ff-section="project-vinqa"'), ['home', 'projects'].includes(view))
      assert.equal(html.includes('data-ff-section="job-current"'), view === 'work')
      if (['home', 'projects'].includes(view)) {
        assert.ok(html.includes('aria-haspopup="dialog"'))
        assert.ok(!html.includes('portfolio-project__details'))
      }
      if (view === 'about') assert.ok(html.includes('data-mark') && html.includes('data-technology-loop'))
      if (view === 'about') assert.ok(html.includes(portfolio[language].profile.portrait.src) && html.includes(portfolio[language].profile.portrait.alt) && !html.includes('/portrait/reference.jpg'))
      assert.ok(html.includes('role="region"') && html.includes('tabindex="-1"'))
      if (view === 'home') assert.ok(html.includes(portfolio[language].ui.experience))
    }
    for (const language of ['vi', 'en']) for (const compact of [false, true]) {
      const portrait = portfolio[language].profile.portrait
      for (const [Component, extra] of [[PortfolioCover, { time: '12:34', onNavigate() {} }], [PortfolioContact, { onReturnToEntry() {} }]]) {
        const html = renderToStaticMarkup(createElement(Component, { data: portfolio[language], compact, ...extra }))
        assert.ok(html.includes(`src="${portrait.src}"`) && html.includes(portrait.alt))
        assert.ok(!html.includes('/portrait/reference.jpg') && !html.includes('viewBox="610'))
      }
    }
  } finally { await server.close() }
})
