import TechMark from './TechMark'

export default function Build({ content }) {
  return (
    <section className="card build" aria-label="Stack">
      <h2 className="build-title">Stack</h2>
      <p className="build-lead">{content.lead}</p>
      <p className="build-process">{content.process}</p>
      <div className="build-techs">
        {content.stack.map((item) => (
          <span className={`build-tech${item.invert ? ' logo-invert' : ''}`} key={item.id}>
            <span className="build-tech-mark" aria-hidden>
              <TechMark {...item} size={20} />
            </span>
            {item.name}
          </span>
        ))}
      </div>
    </section>
  )
}
