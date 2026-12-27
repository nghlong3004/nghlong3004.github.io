import type { PortfolioViewProps } from '../../types'
import { Icon } from '../Icon'
import { Portrait } from '../Portrait'
import '../../styles/home.css'

export function HomeView({ data, onNavigate, expandedProject, onToggle }: PortfolioViewProps) {
  const vi = data.ui.language === 'Ngôn ngữ'
  const featured = data.projects.filter(project => ['vinqa', 'olympic-humg', 'boom-online'].includes(project.id))
  const copy = vi ? {
    selected: 'Dự án tiêu biểu', all: 'Tất cả dự án', details: 'Xem chi tiết',
    employment: 'Kinh nghiệm',
  } : {
    selected: 'Featured projects', all: 'All projects', details: 'View details',
    employment: 'Experience',
  }

  return <div className="pf-page home-page" data-ff-surface>
    <header className="home-hero" data-ff-section="intro" data-ff-surface>
      <div className="home-hero__copy">
        <p className="pf-meta home-hero__role">{data.profile.role}<br />{data.profile.location}</p>
        <div className="home-hero__summary">
          <div data-framer-component-type="RichTextContainer"><h1 className="pf-name" aria-label={data.profile.name}>{data.profile.displayName}</h1></div>
          <p>{data.profile.bio}</p>
          <p className="pf-meta">{data.profile.intro}</p>
          <div className="home-actions">
            <button type="button" className="pf-action" onClick={() => onNavigate('projects')}>{data.ui.explore}<Icon size={15} /></button>
            <button type="button" className="pf-action home-action--quiet" onClick={() => onNavigate('about')}>{vi ? 'Về mình' : 'About me'}</button>
          </div>
        </div>
      </div>
      <div style={{ overflow: 'hidden' }} data-ff-surface><div data-framer-background-image-wrapper="true">
        <Portrait portrait={data.profile.portrait} className="home-hero__portrait" />
      </div></div>
      <div className="home-hero__fade-end" data-ff-surface aria-hidden="true" />
    </header>

    <section className="pf-section home-work" data-ff-section="projects" data-ff-surface>
      <div className="home-section-heading">
        <div data-framer-component-type="RichTextContainer"><h2>{copy.selected}</h2></div>
        <button type="button" className="pf-action home-action--quiet" onClick={() => onNavigate('projects')}>{copy.all}<Icon size={15} /></button>
      </div>
      <div className="home-projects">
        {featured.map(project => <article key={project.id} className="home-project" data-ff-section={`project-${project.id}`} tabIndex={-1} aria-label={project.title}>
          <div className="home-project__media"><div data-framer-background-image-wrapper="true">
            <img className="home-project__image" src={project.image.src} alt={project.image.alt} loading="lazy" />
          </div></div>
          <div className="home-project__copy">
            <p className="pf-meta">{project.category} · {project.year}</p>
            <div className="pf-detail-title">
              <div data-framer-component-type="RichTextContainer"><h3 className="pf-card-title">{project.title}</h3></div>
              <button type="button" className="pf-detail-trigger" aria-label={`${copy.details}: ${project.title}`} aria-haspopup="dialog" aria-expanded={expandedProject === project.id} onClick={() => onToggle(project.id)}>
                <Icon size={20} />
              </button>
            </div>
            <p>{project.summary}</p>
          </div>
        </article>)}
      </div>
    </section>

    <section className="pf-section home-employment" data-ff-section="employment">
      <div className="home-section-heading">
        <div data-framer-component-type="RichTextContainer"><h2>{copy.employment}</h2></div>
        <button type="button" className="pf-action" onClick={() => onNavigate('work')}>{data.ui.experience}<Icon size={15} /></button>
      </div>
      <ul className="home-employers">
        {data.experience.map(job => <li className="home-employer" key={job.company}>
          {job.logo ? <img src={job.logo} alt={job.company} loading="lazy" /> : null}
          <div><h3 className="pf-card-title">{job.company}</h3><p>{job.role}</p><p className="pf-meta">{job.period}</p></div>
        </li>)}
      </ul>
    </section>

    <footer className="home-footer" data-ff-surface>
      <div>
        <div data-framer-component-type="RichTextContainer"><h2>{data.ui.contactHeading}</h2></div>
        <p>{data.ui.contactIntro}</p>
      </div>
      <button type="button" className="pf-action" onClick={() => onNavigate('contact')}>{data.ui.contact}<Icon size={15} /></button>
    </footer>
  </div>
}
