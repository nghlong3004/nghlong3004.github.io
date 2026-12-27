import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('About uses bilingual technology headings and only loop inputs lose the three labels', async () => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
  })
  try {
    const { HomeView } = await server.ssrLoadModule('/src/features/portfolio/components/views/HomeView.tsx')
    const { AboutView } = await server.ssrLoadModule('/src/features/portfolio/components/views/AboutView.tsx')
    const { portfolio } = await server.ssrLoadModule('/src/features/portfolio/data/portfolio.ts')
    const removed = ['OAuth2/JWT', 'WebSocket', 'A* Pathfinding']

    for (const language of ['vi', 'en']) {
      const data = portfolio[language]
      assert.ok(!renderToStaticMarkup(createElement(HomeView, { data })).includes('data-technology-loop'))
      for (const [view, expectedHeading] of [[AboutView, language === 'vi' ? 'Công nghệ sử dụng' : 'Tools I work with']]) {
        const html = renderToStaticMarkup(createElement(view, {
          data,
          onNavigate() {},
          onToggle() {},
          expandedProject: null,
        }))
        assert.ok(html.includes(`aria-label="${expectedHeading}"`), `${language} heading: ${expectedHeading}`)
        const loopNames = [...html.matchAll(/technology-loop__name">([^<]+)</g)].map((match) => match[1])
        for (const name of removed) assert.ok(!loopNames.includes(name), `${language} loop includes ${name}`)
      }
      for (const project of data.projects) {
        for (const label of removed) assert.ok(!project.techStack.includes(label), `${language} ${project.id} ${label}`)
      }
    }

    for (const language of ['vi', 'en']) {
      const olympic = portfolio[language].projects.find(({ id }) => id === 'olympic-humg')
      assert.ok(olympic.role.some(({ items = [] }) => items.some((item) => item.includes('OAuth2') && item.includes('JWT'))))
    }
  } finally {
    await server.close()
  }
})
