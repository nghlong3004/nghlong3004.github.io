import type { PortfolioData } from '../types'
import { useState } from 'react'
import { RainGame } from './RainGame'
import '../styles/rain-game.css'
import { ContentBlocks } from './ContentBlocks'

export function QuickView({ data, onExit, onLanguage }: {
  data: PortfolioData
  onExit: () => void
  onLanguage: () => void
}) {
  const [playing, setPlaying] = useState(false)
  const vi = data.ui.language === 'Ngôn ngữ'
  return <main className="quick-view">
    <nav>
      <button autoFocus onClick={onExit}>← {vi ? 'Về màn hình khóa' : 'Back to lock screen'}</button>
      <button onClick={onLanguage}>{vi ? 'English' : 'Tiếng Việt'}</button>
    </nav>
    <header>
      <p>{data.profile.role} · {data.profile.location}</p>
      <h1>{data.profile.name}</h1>
      <a href={`mailto:${data.profile.email}`}>{data.profile.email}</a>
      {data.links.filter(link => link.icon !== 'mail').map(link => <a key={link.url} href={link.url}>{link.label}</a>)}
    </header>
    <h2>{data.ui.archive}</h2>
    {data.projects.map(project => <details key={project.id}>
      <summary><img width="64" height="64" loading="lazy" src={project.image.src} alt="" />
        <span><strong>{project.title}</strong><br />{project.summary}</span>
      </summary>
      <p>{project.techStack.join(' / ')}</p>
      <ContentBlocks blocks={project.details} />
      <h3>{data.ui.role}</h3>
      <ContentBlocks blocks={project.role} />
      {project.liveUrl && <a href={project.liveUrl}>{data.ui.live} ↗</a>}
      {project.sourceCode && <a href={project.sourceCode}>{data.ui.code} ↗</a>}
    </details>)}
    <h2>{data.ui.experience}</h2>
    {data.experience.map(job => <section key={job.company}>
      <h3>{job.company} · {job.period}</h3><p>{job.role}</p>
    </section>)}
    <h2>{data.ui.impact}</h2>
    <dl>{data.impact.map(metric => <div key={metric.label}><dt>{metric.value}</dt><dd>{metric.label}</dd></div>)}</dl>
    <h2>{data.ui.honors}</h2>
    {data.honors.map(item => <section key={item.id}><h3>{item.name}</h3><p>{item.description}</p></section>)}
    <h2>{vi ? 'Ghi chú' : 'Notes'}</h2>
    {data.story.notes.map(note => <section key={note.title}><h3>{note.title}</h3><p>{note.body}</p></section>)}
    <button type="button" aria-expanded={playing} onClick={() => setPlaying(!playing)}>{playing ? (vi ? 'Đóng trò chơi' : 'Close game') : (vi ? 'Chơi Né sét' : 'Play Rain Dodge')}</button>
    {playing && <RainGame vi={vi} />}
  </main>
}
