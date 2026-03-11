import { useState } from 'react'
import { experience } from '../data/portfolio'
import './Experience.css'

export default function Experience() {
  const [open, setOpen] = useState<Record<string, boolean>>({ '0-0': true })
  const toggle = (k: string) => setOpen(p => ({ ...p, [k]: !p[k] }))

  return (
    <section id="experience" className="exp section">
      <div className="container">
        <div className="sec-label">Experience</div>
        <h2 className="sec-title">
          Where I've <span className="hi">Worked</span>
        </h2>

        <div className="exp__list">
          {experience.map((co, ci) => (
            <div key={ci} className="exp__company">

              {/* Company header */}
              <div className="exp__co-header">
                <div className="exp__co-icon">{co.emoji}</div>
                <div>
                  <div className="exp__co-name">{co.company}</div>
                  <div className="exp__co-meta">{co.location} · {co.duration}</div>
                </div>
              </div>

              {/* Roles */}
              <div className="exp__roles">
                {co.roles.map((role, ri) => {
                  const key = `${ci}-${ri}`
                  const isOpen = open[key]
                  return (
                    <div key={ri} className="exp__role">
                      <div className="exp__track">
                        <div className={`exp__node ${role.current ? 'exp__node--live' : ''}`} />
                        {ri < co.roles.length - 1 && <div className="exp__line" />}
                      </div>

                      <div className="exp__body">
                        <button className="exp__toggle" onClick={() => toggle(key)}>
                          <div className="exp__toggle-left">
                            <span className="exp__role-title">{role.title}</span>
                            {role.current && <span className="exp__live-badge">Current</span>}
                          </div>
                          <div className="exp__toggle-right">
                            <span className="exp__period">{role.period}</span>
                            <svg
                              className={`exp__chevron ${isOpen ? 'exp__chevron--up' : ''}`}
                              width="14" height="14" viewBox="0 0 24 24"
                              fill="none" stroke="currentColor" strokeWidth="2"
                            >
                              <polyline points="6 9 12 15 18 9"/>
                            </svg>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="exp__detail">
                            <ul className="exp__points">
                              {role.points.map((pt, pi) => (
                                <li key={pi} className="exp__point">
                                  <span className="exp__arrow">→</span>{pt}
                                </li>
                              ))}
                            </ul>
                            <div className="exp__tags">
                              {role.tags.map(t => <span key={t} className="tag">{t}</span>)}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}