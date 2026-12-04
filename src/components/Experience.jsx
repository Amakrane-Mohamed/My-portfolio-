export default function Experience({ experience, mode }) {
  return (
    <section className="card experience" id="experience" aria-label="Experience">
      <h2 className="experience-title">Experience</h2>
      <p className="experience-lead">
        {mode === 'fullstack'
          ? 'Product engineering across APIs, AI integrations, and shipped software.'
          : 'REBORN now. ABDC before that. Med You in first.'}
      </p>
      <div className="experience-grid">
        {experience.map((job) => (
          <article className="experience-item" key={job.id}>
            <img
              className="experience-logo"
              src={job.logo}
              alt=""
              style={{ background: job.logoBg }}
            />
            <div className="experience-copy">
              <h3>{job.role}</h3>
              <p className="experience-company">
                {job.company}
                <span> · {job.type}</span>
              </p>
              <p className="experience-meta">
                {job.dates}
                <span> · {job.place}</span>
              </p>
              <p className="experience-text">{job.text}</p>
              {job.highlights?.length ? (
                <ul className="experience-highlights">
                  {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              ) : null}
              {job.stack?.length ? (
                <div className="experience-stack">
                  {job.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
