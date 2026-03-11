import { useState } from 'react'
import { profile, education, certifications } from '../data/portfolio'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <section id="contact" className="contact section">
        <div className="container">
          <div className="sec-label">Contact</div>
          <h2 className="sec-title">
            Let's <span className="hi">Connect</span>
          </h2>

          <div className="contact__grid">

            {/* Left */}
            <div className="contact__left">
              <p className="contact__text">
                I'm open to AI Engineering roles and interesting collaborations — especially in EdTech, developer tools, and AI-powered products.
              </p>
              <p className="contact__text">
                Whether it's a full-time role, freelance project, or just a technical conversation, feel free to reach out.
              </p>

              <div className="contact__actions">
                <button className="contact__email" onClick={copy}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  {copied ? '✓ Copied to clipboard!' : profile.email}
                </button>

                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__social">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                  LinkedIn
                </a>

                <a href={profile.github} target="_blank" rel="noreferrer" className="contact__social">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>

            {/* Right */}
            <div className="contact__right">

              {/* Education */}
              <div className="contact__card">
                <div className="contact__card-title">🎓 Education</div>
                {education.map((e, i) => (
                  <div key={i}>
                    <div className="contact__school">{e.school}</div>
                    <div className="contact__degree">{e.degree}</div>
                    <div className="contact__period">{e.period}</div>
                  </div>
                ))}
              </div>

              {/* Certs */}
              <div className="contact__card">
                <div className="contact__card-title">🏅 Certifications</div>
                <div className="contact__certs">
                  {certifications.map((c, i) => (
                    <div key={i} className="contact__cert">
                      <div className="contact__cert-name">{c.name}</div>
                      <div className="contact__cert-meta">{c.issuer} · {c.date}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <div className="footer__logo">
              <span>RB</span>
              <span className="footer__dot" />
            </div>
            <p className="footer__copy">© 2026 Raman Balchamy · Built with React + Vite + TypeScript</p>
            <div className="footer__links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github}   target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}