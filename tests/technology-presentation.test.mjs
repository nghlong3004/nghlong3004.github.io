import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'vite'

test('Project technology lists omit three labels while preserving the Olympic narrative', async () => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
  })
  try {
    const { portfolio } = await server.ssrLoadModule('/src/features/portfolio/data/portfolio.ts')
    const removed = ['OAuth2/JWT', 'WebSocket', 'A* Pathfinding']

    for (const language of ['vi', 'en']) {
      const data = portfolio[language]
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
