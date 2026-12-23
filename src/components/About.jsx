import { Code2, Database, Layers, Award } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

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
              From low-level logic to production-ready interfaces
            </h3>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              As a 4th year BS Information Technology student, my coursework and personal builds span
              both ends of the stack. Starting with C, C++, and Java gave me a strong foundation in
              memory, data structures, and object-oriented design.
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              Today I apply that foundation to building fast, maintainable web applications with
              React, JavaScript, HTML, PHP, and MySQL, alongside Android development in Kotlin and
              automation in Python.
            </p>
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
