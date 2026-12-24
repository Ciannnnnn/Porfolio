import { Code2, Database, Layers, Award } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const EDUCATION = [
  {
    stage: 'Elementary School',
    grade: 'Grades 1–6',
    school: 'Doce Martires Elementary School',
  },
  {
    stage: 'Junior High School',
    grade: 'Grades 8–10',
    school: 'La Paz National High School',
  },
  {
    stage: 'Senior High School',
    grade: 'Grades 11–12 · STEM Strand',
    school: 'La Paz National High School',
  },
  {
    stage: 'Bachelor of Science in Information Technology',
    grade: 'College',
    school: 'President Ramon Magsaysay State University',
  },
];

const PILLARS = [
  {
    icon: Layers,
    title: 'Full-Stack Web',
    text: 'Architecting responsive interfaces in React, HTML, and JavaScript backed by PHP and MySQL.',
  },
  {
    icon: Code2,
    title: 'Systems & Core CS',
    text: 'Writing structured, memory-aware programs in C, C++, Java, and Python.',
  },
  {
    icon: Database,
    title: 'Mobile & Data',
    text: 'Building modern Android apps in Kotlin backed by normalized relational databases.',
  },
  {
    icon: Award,
    title: 'Hackathon Tested',
    text: 'Proven under competition pressure at RAITE 2026 and collegiate IT hackathons.',
  },
];

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <div className={`section-header reveal ${visible ? 'is-visible' : ''}`}>
          <div className="section-index">01 // Profile</div>
          <h2 className="section-title">Engineering with clarity and range</h2>
          <p className="section-subtitle">
            {PROFILE.university} — 4th Year Bachelor of Science in Information Technology.
          </p>
        </div>

        <div className="about-grid">
          <div
            className={`tech-panel reveal reveal-delay-1 ${visible ? 'is-visible' : ''}`}
            style={{ padding: '2rem' }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '0.76rem',
                color: 'var(--blue-cyan)',
                marginBottom: '1rem',
              }}
            >
              // ACADEMIC_BACKGROUND
            </div>
            <h3
              className="font-display"
              style={{ margin: '0 0 1rem', fontSize: '1.35rem', fontWeight: 600 }}
            >
              My Academic Journey
            </h3>
            <div className="education-flow">
              {EDUCATION.map((item, index) => (
                <div className="education-entry" key={item.stage}>
                  <article className="education-card">
                    <span className="education-grade">{item.grade}</span>
                    <h4 className="font-display">{item.stage}</h4>
                    <p>{item.school}</p>
                  </article>
                  {index < EDUCATION.length - 1 && (
                    <div className="education-arrow" aria-hidden="true">
                      <svg viewBox="0 0 36 44" className="education-connector">
                        <defs>
                          <linearGradient id={`education-gradient-${index}`} x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="var(--blue-cobalt)" stopOpacity="0.25" />
                            <stop offset="60%" stopColor="var(--blue-electric)" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="var(--blue-cyan)" stopOpacity="1" />
                          </linearGradient>
                        </defs>
                        <circle cx="18" cy="4" r="2.2" className="education-dot" />
                        <line x1="18" y1="6.5" x2="18" y2="33" className="education-track" />
                        <line
                          x1="18"
                          y1="6.5"
                          x2="18"
                          y2="33"
                          className="education-beam"
                          stroke={`url(#education-gradient-${index})`}
                          style={{ animationDelay: `${index * 0.35}s` }}
                        />
                        <path
                          d="M13.5 23.5 L18 28 L22.5 23.5"
                          className="education-chevron-ghost"
                          style={{ animationDelay: `${index * 0.35}s` }}
                        />
                        <path
                          d="M12.5 29.5 L18 35 L23.5 29.5"
                          className="education-arrowhead"
                          stroke={`url(#education-gradient-${index})`}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`tech-panel reveal reveal-delay-${(idx % 4) + 1} ${visible ? 'is-visible' : ''}`}
                  style={{ padding: '1.35rem' }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '9px',
                      background: 'rgba(14, 165, 233, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      color: 'var(--blue-cyan)',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h4
                    className="font-display"
                    style={{ margin: '0 0 0.4rem', fontSize: '1.02rem', fontWeight: 600 }}
                  >
                    {item.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 1.5rem;
          align-items: stretch;
        }
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .education-flow {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .education-card {
          padding: 1rem 1.1rem;
          border: 1px solid var(--border-tech);
          border-radius: 12px;
          background: linear-gradient(135deg, var(--bg-surface), var(--bg-elevated));
          box-shadow: 0 14px 30px -26px rgba(14, 165, 233, 0.7);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .education-card:hover {
          transform: translateY(-2px);
          border-color: var(--border-tech-strong);
          box-shadow: 0 16px 30px -22px rgba(14, 165, 233, 0.65);
        }
        .education-grade {
          display: block;
          margin-bottom: 0.35rem;
          color: var(--blue-cyan);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .education-card h4 {
          margin: 0;
          font-size: 0.98rem;
          font-weight: 600;
        }
        .education-card p {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.84rem;
          line-height: 1.5;
        }
        .education-arrow {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 2.75rem;
          margin: 0.1rem 0;
        }
        .education-connector {
          width: 36px;
          height: 100%;
          overflow: visible;
        }
        .education-dot {
          fill: var(--blue-cyan);
          opacity: 0.7;
        }
        .education-track,
        .education-beam,
        .education-chevron-ghost,
        .education-arrowhead {
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .education-track {
          stroke: var(--border-tech);
          stroke-width: 1.5;
        }
        .education-beam {
          stroke-width: 2;
          stroke-dasharray: 10 24;
          animation: educationBeam 1.9s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .education-chevron-ghost {
          stroke: var(--blue-cyan);
          stroke-width: 1.5;
          opacity: 0.2;
          animation: educationChevronPulse 1.9s ease-in-out infinite;
        }
        .education-arrowhead {
          stroke-width: 2;
          filter: drop-shadow(0 0 4px rgba(56, 189, 248, 0.35));
        }
        @keyframes educationBeam {
          0% {
            stroke-dashoffset: 10;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -24;
            opacity: 0;
          }
        }
        @keyframes educationChevronPulse {
          0%, 100% {
            opacity: 0.12;
          }
          50% {
            opacity: 0.55;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .education-beam,
          .education-chevron-ghost {
            animation: none;
          }
        }
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .pillars-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
