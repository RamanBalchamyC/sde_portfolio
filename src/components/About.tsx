import { profile } from '../data/portfolio'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="sec-label">About Me</div>
        <div className="about__grid">

          {/* Left — avatar + meta */}
          <div className="about__left">
            <div className="about__avatar">
              <div className="about__avatar-ring" />
              <div className="about__avatar-circle">
                <span className="about__initials">RB</span>
              </div>
              <div className="about__status">
                <span className="about__status-dot" />
                Open to AI Roles
              </div>
            </div>

            <div className="about__meta">
              <div className="about__meta-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {profile.location}
              </div>
              <div className="about__meta-row">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                {profile.pronouns}
              </div>
            </div>

            <div className="about__socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="about__social-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="about__social-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* Right — bio */}
          <div className="about__right">
            <h2 className="sec-title">
              Turning Ideas Into<br />
              <span className="hi">Scalable Products</span>
            </h2>

            {profile.about.map((para, i) => (
              <p key={i} className="about__para">{para}</p>
            ))}

            <div className="about__callout">
              <span className="about__callout-icon">🎯</span>
              <div>
                <strong>Currently:</strong> Transitioning from Frontend Development to AI Engineering — building AI-powered features for EdTech at scale.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}