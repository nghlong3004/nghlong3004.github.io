import type { PortfolioViewProps } from '../../types'
import { Portrait } from '../Portrait'
import { Icon } from '../Icon'
import { Mark, MarkerText } from '../kokonut/MarkerText'
import { TechnologyLoop } from '../TechnologyLoop'
import '../../styles/about.css'

export function AboutView({ data, onNavigate }: PortfolioViewProps) {
  const vi = data.ui.language === 'Ngôn ngữ'
  const opening = data.story.intro.split(/ \(|\./, 1)[0]
  const technologies = [...new Set(data.projects.flatMap(project => project.techStack))]

  return <article className="pf-page about-view" data-ff-surface>
    <header className="about-view__hero" data-ff-section="intro" data-ff-surface>
      <div className="about-view__copy pf-page--dark" data-ff-surface>
        <div className="pf-header">
          <div data-framer-component-type="RichTextContainer"><h1>{data.ui.intro}</h1></div>
        </div>
        <div className="about-view__introduction">
          <MarkerText as="p" show><Mark>{opening}</Mark>{data.story.intro.slice(opening.length)}</MarkerText>
          <div className="about-view__actions">
            <button type="button" className="pf-action pf-action--accent" onClick={() => onNavigate('contact')}>{data.ui.contact} <Icon size={15} /></button>
          </div>
        </div>
      </div>
      <div className="about-view__media" data-ff-surface><div data-framer-background-image-wrapper="true">
        <Portrait portrait={data.profile.portrait} className="about-view__portrait" />
      </div></div>
    </header>

    <section className="about-view__tools" data-ff-section="tools" aria-label={vi ? 'Công nghệ sử dụng' : 'Tools I work with'}>
      <TechnologyLoop technologies={technologies} syncKey="about-technologies" language={vi ? 'vi' : 'en'} />
    </section>
  </article>
}
