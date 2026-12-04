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
              {item.src ? <img src={item.src} alt="" /> : <span className="build-tech-mark-text">{item.mark}</span>}
            </span>
            {item.name}
          </span>
        ))}
      </div>
    </section>
  )
}
