import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, GraduationCap, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contacts.email}`;
    }
  };

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        paddingTop: '8.2rem',
        paddingBottom: '5.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Subtle targeted blue technical glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-140px',
          right: '-120px',
          width: '560px',
          height: '560px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.16) 0%, rgba(14, 165, 233, 0.05) 45%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container hero-grid">
        {/* Left Column */}
        <div>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(14, 165, 233, 0.09)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              color: 'var(--blue-ice)',
              fontSize: '0.78rem',
              marginBottom: '1.5rem',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#38bdf8',
                boxShadow: '0 0 10px #38bdf8',
                animation: 'pulseSlow 2.4s ease-in-out infinite',
              }}
            />
            BSIT 4th Year · Open for Internships &amp; Collaborations
          </div>

          <h1
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(2.4rem, 5vw, 3.85rem)',
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.035em',
              color: 'var(--text-primary)',
            }}
          >
            {PROFILE.name}
          </h1>

          <p
            className="font-display"
            style={{
              margin: '0.85rem 0 0',
              fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)',
              fontWeight: 500,
              color: 'var(--blue-cyan)',
              letterSpacing: '-0.015em',
            }}
          >
            {PROFILE.tagline}
          </p>

          <p
            style={{
              margin: '1.25rem 0 0',
              maxWidth: '580px',
              fontSize: '1.02rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.72,
            }}
          >
            {PROFILE.bio}
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.9rem',
              marginTop: '2rem',
            }}
          >
            <a href="#hackathons" className="btn-primary">
              View Hackathons &amp; Work
              <ArrowRight size={17} />
            </a>

            <button type="button" onClick={handleCopyEmail} className="btn-secondary">
              {copied ? <Check size={16} color="#38bdf8" /> : <Copy size={16} />}
              <span className="font-mono" style={{ fontSize: '0.84rem' }}>
                {copied ? 'Email Copied!' : PROFILE.contacts.email}
              </span>
            </button>
          </div>

          {/* Quick Spec Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '1rem',
              marginTop: '2.75rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <GraduationCap size={18} color="#38bdf8" />
              <div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  EDUCATION
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>4th Year BSIT · PRMSU</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Cpu size={18} color="#38bdf8" />
              <div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  CORE STACK
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>10 Languages &amp; Tools</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <MapPin size={18} color="#38bdf8" />
              <div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  BASE
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{PROFILE.location}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Portrait Blueprint Card */}
        <div className="hero-card-wrap">
          <div
            className="tech-panel corner-frame"
            style={{
              padding: '1.1rem',
              maxWidth: '380px',
              width: '100%',
              margin: '0 auto',
            }}
          >
            {/* Top window bar */}
            <div
              className="font-mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                paddingBottom: '0.8rem',
                marginBottom: '0.9rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <span>profile_id // jcl-2026</span>
              <span style={{ color: 'var(--blue-cyan)' }}>STATUS: ACTIVE</span>
            </div>

            {/* Portrait Image */}
            <div
              style={{
                position: 'relative',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                backgroundColor: '#0b1220',
                aspectRatio: '4 / 5',
              }}
            >
              <img
                src={PROFILE.avatar}
                alt="Portrait of John Cian L. Lioc"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 58%, rgba(6, 10, 18, 0.88) 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.95rem',
                  left: '1rem',
                  right: '1rem',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>
                    John Cian L. Lioc
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--blue-ice)' }}>
                    RAITE 2026 Competitor
                  </div>
                </div>
                <a
                  href={`mailto:${PROFILE.contacts.email}`}
                  aria-label="Send email to John Cian L. Lioc"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    background: 'rgba(14, 165, 233, 0.2)',
                    border: '1px solid rgba(56, 189, 248, 0.45)',
                    color: '#fff',
                    textDecoration: 'none',
                  }}
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            {/* Bottom tech telemetry */}
            <div
              className="font-mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '0.85rem',
                fontSize: '0.73rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>REACT · PHP · KOTLIN</span>
              <span style={{ color: 'var(--blue-cyan)' }}>C / C++ / JAVA</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.9fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (max-width: 920px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.75rem;
          }
        }
      `}</style>
    </section>
  );
}
