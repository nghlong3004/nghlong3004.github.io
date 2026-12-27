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
        ? 'Từ game đặt bom đến trang luyện đề Olympic. Mở từng dự án để xem mình đã làm gì và muốn sửa gì tiếp.'
        : 'A multiplayer game, an Olympiad practice site and two testing tools. Open a project to see what I built and what I’d change next.'}</p>
    </header>

    <section className="pf-projects__gallery" data-ff-section="projects" aria-label={data.ui.gallery}>
      {data.projects.map(project => <figure
        className="pf-projects__tile"
        key={project.id}
        data-ff-section={`project-${project.id}`}
      >
        <button
          className="pf-projects__image"
          type="button"
          onClick={() => onToggle(project.id)}
          aria-haspopup="dialog"
          aria-expanded={expandedProject === project.id}
          aria-label={`${data.ui.open}: ${project.title}`}
        >
          <div data-framer-background-image-wrapper="true" style={{ height: '100%' }}><img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
          /></div>
          <span className="pf-projects__open" aria-hidden="true">{data.ui.open}<Icon /></span>
        </button>
        <figcaption>
          <div className="pf-projects__caption"><h3 className="pf-card-title">{project.title}</h3><span className="pf-meta">{project.year}</span></div>
          <p className="pf-meta pf-projects__category">{project.category}</p>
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
