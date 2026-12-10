import { MousePointerClick } from 'lucide-react'
import TechMark from './TechMark'

export default function WorkList({ onOpen, projects }) {
  return (
    <section className="card work" id="work">
      <h2 className="work-title">Work</h2>
      <p className="work-lead">
        Mobile apps built for everyday life.
      </p>
      <div className="work-grid">
        {projects.map((app) => {
          const meta = [app.surface || app.platform, app.year, app.client].filter(Boolean).join(' · ')
          return (
            <button key={app.id} type="button" className={`project${app.featured ? ' project-featured' : ''}`} onClick={() => onOpen(app)}>
              {Array.isArray(app.media) ? (
                <span className="project-gallery" aria-hidden>
                  {app.media.map((image) => <img key={image} src={image} alt="" />)}
                </span>
              ) : null}
              <span className="project-topline">
                <img className="thumb thumb-icon" src={app.icon} alt="" />
                <span className="project-copy">
                  <h3>{app.name}</h3>
                  {meta ? <p className="project-meta">{meta}</p> : null}
                  <p>{app.summary}</p>
                </span>
              </span>
              {app.technologies?.length ? (
                <span className="project-tech" aria-label="Technologies used">
                  {app.technologies.map((item) => (
                    <span className="project-tech-item" key={item.id} title={item.name}>
                      <TechMark {...item} size={26} />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </span>
              ) : null}
              {app.media && !Array.isArray(app.media) ? (
                <span className="project-media" aria-hidden>
                  <img src={app.media} alt="" />
                </span>
              ) : null}
              <span className="project-open" aria-hidden>
                <MousePointerClick size={16} strokeWidth={2.2} />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
