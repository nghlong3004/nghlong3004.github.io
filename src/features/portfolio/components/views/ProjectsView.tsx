import type { PortfolioViewProps } from '../../types'
import { Icon } from '../Icon'
import '../../styles/projects.css'

export function ProjectsView({ data, expandedProject, onToggle, onNavigate }: PortfolioViewProps) {
  const vi = data.ui.language === 'Ngôn ngữ'

  return <div className="pf-page pf-projects" data-ff-surface>
    <header className="pf-header pf-projects__header">
      <div className="pf-projects__heading">
        <div data-framer-component-type="RichTextContainer"><h1>{data.ui.archive}</h1></div>
        <p className="pf-meta">{vi ? 'Trò chơi · Công cụ · Web' : 'Games · Tools · Web'}</p>
      </div>
      <p className="pf-projects__intro">{vi
        ? 'Mình từng làm game đặt bom, trang luyện đề Olympic và hai công cụ kiểm thử.'
        : 'I built a multiplayer game, an Olympiad practice site and two testing tools.'}</p>
    </header>

    <section className="pf-projects__gallery" data-ff-section="projects" aria-label={data.ui.gallery}>
      {data.projects.map(project => <figure
        className="pf-projects__tile"
        key={project.id}
        data-ff-section={`project-${project.id}`}
      >
        <div className="pf-projects__image">
          <div data-framer-background-image-wrapper="true" style={{ height: '100%' }}><img
            src={project.images[0] ?? project.image.src}
            alt={project.images[0] && project.images[0] !== project.image.src
              ? `${vi ? 'Giao diện' : 'Screenshot of'} ${project.title}` : project.image.alt}
            loading="lazy"
            decoding="async"
          /></div>
        </div>
        <figcaption>
          <div className="pf-detail-title">
            <h3 className="pf-card-title">{project.title}</h3>
            <button className="pf-detail-trigger" type="button" onClick={() => onToggle(project.id)}
              aria-haspopup="dialog" aria-expanded={expandedProject === project.id} aria-label={`${data.ui.open}: ${project.title}`}>
              <Icon size={20} />
            </button>
          </div>
          <p className="pf-meta pf-projects__category">{project.category} · {project.year}</p>
          <p className="pf-projects__summary">{project.summary}</p>
        </figcaption>
      </figure>)}
    </section>

    <section className="pf-section pf-projects__close">
      <div data-framer-component-type="RichTextContainer"><h2>{vi ? 'Bạn muốn hỏi thêm gì không?' : 'Questions about a project?'}</h2></div>
      <button className="pf-action" type="button" onClick={() => onNavigate('contact')}>
        {data.ui.contact}<Icon />
      </button>
    </section>
  </div>
}
