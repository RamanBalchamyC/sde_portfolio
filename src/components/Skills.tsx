import { skills, skillColors, aiJourney } from '../data/portfolio'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="sec-label">Skills</div>
        <h2 className="sec-title">
          My <span className="hi">Tech Stack</span>
        </h2>

        {/* Skill cards */}
        <div className="skills__grid">
          {(Object.keys(skills) as Array<keyof typeof skills>).map(cat => (
            <div key={cat} className="skills__card" style={{ '--cat-color': skillColors[cat] } as React.CSSProperties}>
              <div className="skills__cat-header">
                <span className="skills__cat-name" style={{ color: skillColors[cat] }}>{cat}</span>
              </div>
              <div className="skills__tags">
                {skills[cat].map(s => (
                  <span key={s} className="skills__tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AI Journey tracker */}
        <div className="skills__journey">
          <div className="skills__journey-header">
            <span>🚀</span>
            <span>AI Engineering Journey — 8-Week Roadmap</span>
          </div>
          <div className="skills__track">
            {aiJourney.map((step, i) => (
              <div key={i} className="skills__step">
                <div className={`skills__step-dot ${step.done ? 'done' : step.active ? 'active' : ''}`} />
                <span className={`skills__step-label ${step.done ? 'done' : step.active ? 'active' : ''}`}>
                  {step.label}
                </span>
                {i < aiJourney.length - 1 && (
                  <div className={`skills__step-line ${step.done ? 'done' : ''}`} />
                )}
              </div>
            ))}
          </div>
          <div className="skills__journey-note">Week 1 & 2 complete · Week 3 in progress</div>
        </div>
      </div>
    </section>
  )
}