import { projects } from '../data/portfolio'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="proj section">
      <div className="container">
        <div className="sec-label">Projects</div>
        <h2 className="sec-title">
          Things I've <span className="hi">Built</span>
        </h2>

        <div className="proj__grid">
          {projects.map((p, i) => (
            <div key={i} className="proj__card">
              <div className="proj__card-glow" />

              <div className="proj__top">
                <span className="proj__badge">{p.badge}</span>
                <a href={p.link} target="_blank" rel="noreferrer" className="proj__link">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  {p.linkLabel}
                </a>
              </div>

              <h3 className="proj__title">{p.title}</h3>
              <p className="proj__desc">{p.desc}</p>

              <div className="proj__tech">
                {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}