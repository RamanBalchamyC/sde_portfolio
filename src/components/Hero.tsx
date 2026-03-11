import { useEffect, useRef } from 'react'
import { profile, stats } from '../data/portfolio'
import './Hero.css'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particles
    const dots = Array.from({ length: 55 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r:  Math.random() * 1.4 + 0.4,
      a:  Math.random() * 0.35 + 0.08,
    }))

    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Lines
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const d = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y)
          if (d < 130) {
            ctx.beginPath()
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.strokeStyle = `rgba(0,210,170,${0.04 * (1 - d / 130)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      // Dots
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy
        if (d.x < 0 || d.x > canvas.width)  d.vx *= -1
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,210,170,${d.a})`
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__glow" />

      <div className="hero__content">
        {/* Status badge */}
        <div className="hero__badge" style={{ animationDelay: '0.1s' }}>
          <span className="hero__badge-dot" />
          Open to AI Engineering Roles
        </div>

        {/* Name */}
        <h1 className="hero__name" style={{ animationDelay: '0.2s' }}>
          {profile.name}
        </h1>

        {/* Role transition */}
        <div className="hero__roles" style={{ animationDelay: '0.35s' }}>
          <span className="hero__role-from">{profile.role}</span>
          <span className="hero__role-arrow">→</span>
          <span className="hero__role-to">{profile.aiRole}</span>
        </div>

        {/* Tagline */}
        <p className="hero__tagline" style={{ animationDelay: '0.5s' }}>
          {profile.tagline}
        </p>

        {/* CTAs */}
        <div className="hero__actions" style={{ animationDelay: '0.65s' }}>
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact"  className="btn btn-outline">Get In Touch</a>
        </div>

        {/* Stats */}
        <div className="hero__stats" style={{ animationDelay: '0.8s' }}>
          {stats.map((s, i) => (
            <div key={i} className="hero__stat">
              <span className="hero__stat-val">{s.value}</span>
              <span className="hero__stat-lbl">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}