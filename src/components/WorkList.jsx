import { MousePointerClick } from 'lucide-react'

export default function WorkList({ onOpen, projects, mode }) {
  return (
    <section className="card work" id="work">
      <h2 className="work-title">Work</h2>
      <p className="work-lead">
        {mode === 'fullstack'
          ? 'Full-stack products, AI workflows, and production integrations.'
          : 'Four apps live on the App Store.'}
      </p>
      <div className="work-grid">
        {projects.map((app) => {
          const meta = [app.surface || app.platform, app.year, app.client].filter(Boolean).join(' · ')
          return (
            <button key={app.id} type="button" className="project" onClick={() => onOpen(app)}>
              <img className="thumb thumb-icon" src={app.icon} alt="" />
              {app.media ? (
                <span className="project-media" aria-hidden>
                  <img src={app.media} alt="" />
                </span>
              ) : null}
              <div className="project-copy">
                <h3>{app.name}</h3>
                {meta ? <p className="project-meta">{meta}</p> : null}
                <p>{app.summary}</p>
              </div>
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
