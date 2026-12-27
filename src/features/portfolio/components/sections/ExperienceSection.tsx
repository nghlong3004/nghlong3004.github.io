import { useEffect, useRef } from 'react'
import type { PortfolioData } from '../../types'
import { Icon } from '../Icon'

export function ExperienceSection({ data, onOpen }: { data: PortfolioData; onOpen: (company: string) => void }) {
  const history = useRef<HTMLElement>(null)
  const vi = data.ui.language === 'Ngôn ngữ'

  useEffect(() => {
    const section = history.current
    const page = section?.closest<HTMLElement>('.pf-work')
    const screen = section?.closest<HTMLElement>('[data-ff-screen-interactive]')
    const viewport = screen?.parentElement
    if (!section || !page || !screen || !viewport) return
    // Follow the rendered scroll offset, excluding the initial unfold.
    let distance = 1
    const update = () => {
      const offset = -parseFloat(screen.style.top || '0')
      page.style.setProperty('--work-offset', `${offset}px`)
      section.style.setProperty('--work-progress', String(Math.min(1, Math.max(0, offset / distance))))
    }
    const measure = () => {
      const height = viewport.clientHeight
      distance = Math.max(1, screen.offsetHeight - height)
      page.style.setProperty('--work-height', `${height}px`)
      update()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(screen)
    resize.observe(viewport)
    const observer = new MutationObserver(update)
    observer.observe(screen, { attributes: true, attributeFilter: ['style'] })
    measure()
    return () => {
      observer.disconnect()
      resize.disconnect()
    }
  }, [])

  return (
    <section ref={history} className="work-history" data-ff-surface data-ff-section="experience" aria-label={data.ui.experience}>
      {data.experience.map(job => (
        <article className={`work-record work-record--${job.current ? 'current' : 'past'}`} key={job.company} data-ff-section={job.current ? 'job-current' : undefined} tabIndex={-1} aria-label={job.company}>
          <header className="work-record__header">
            {job.logo && <img className="work-record__logo" src={job.logoDark ?? job.logo} alt="" width="60" height="60" />}
            <div className="work-record__identity">
              <div className="pf-detail-title">
                <div data-framer-component-type="RichTextContainer"><h2>{job.company}</h2></div>
                {!job.current && <button type="button" className="pf-detail-trigger" aria-haspopup="dialog" data-employer={job.company}
                  aria-label={`${vi ? 'Xem chi tiết' : 'View details'}: ${job.company}`} onClick={() => onOpen(job.company)}>
                  <Icon size={20} />
                </button>}
              </div>
              <p className="work-record__meta">{job.period}</p>
            </div>
          </header>
          {job.current ? <p>{job.role}</p> : <div className="work-record__details">
            <h3>{job.role}</h3>
          </div>}
        </article>
      ))}
    </section>
  )
}
