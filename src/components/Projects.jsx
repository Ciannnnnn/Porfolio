import { CheckCircle2, FolderGit2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <div className={`section-header reveal ${visible ? 'is-visible' : ''}`}>
          <div className="section-index">04 // Applied Builds</div>
          <h2 className="section-title">How I Apply My Stack</h2>
          <p className="section-subtitle">
            Academic, hackathon, and personal architecture patterns across web, mobile, and systems development.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className={`tech-panel reveal reveal-delay-${idx + 1} ${visible ? 'is-visible' : ''}`}
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.4rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--blue-cyan)',
                    }}
                  >
                    BUILD // {project.index}
                  </span>
                  <FolderGit2 size={18} color="#38bdf8" />
                </div>

                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '0.35rem',
                  }}
                >
                  {project.type}
                </div>

                <h3
                  className="font-display"
                  style={{ margin: '0 0 0.75rem', fontSize: '1.22rem', fontWeight: 700 }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    margin: '0 0 1.25rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                  }}
                >
                  {project.description}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                  }}
                >
                  {project.highlights.map((hl) => (
                    <li
                      key={hl}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.84rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <CheckCircle2 size={14} color="#38bdf8" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono"
                    style={{
                      fontSize: '0.74rem',
                      padding: '0.25rem 0.58rem',
                      borderRadius: '6px',
                      background: 'rgba(37, 99, 235, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.22)',
                      color: 'var(--blue-ice)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 960px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
