import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { TECH_STACK, STACK_CATEGORIES } from '../data/portfolioData';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, visible] = useReveal();

  const filteredTech =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <section id="stack" className="section">
      <div className="container" ref={ref}>
        <div
          className={`section-header reveal ${visible ? 'is-visible' : ''}`}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
          }}
        >
          <div>
            <div className="section-index">02 // Technical Stack</div>
            <h2 className="section-title">Languages &amp; Core Technologies</h2>
            <p className="section-subtitle">
              10 technologies spanning web interfaces, backend APIs, Android mobile, and systems programming.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical stack by category"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0.35rem',
              borderRadius: '11px',
              background: 'rgba(11, 18, 32, 0.9)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {STACK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="font-mono"
                  style={{
                    padding: '0.48rem 0.9rem',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    color: isActive ? '#fff' : 'var(--text-secondary)',
                    background: isActive
                      ? 'linear-gradient(135deg, var(--blue-cobalt), var(--blue-electric))'
                      : 'transparent',
                    boxShadow: isActive ? '0 4px 14px rgba(37, 99, 235, 0.35)' : 'none',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech Grid */}
        <div className="stack-grid">
          {filteredTech.map((tech, idx) => (
            <div
              key={tech.id}
              className={`tech-panel reveal ${visible ? 'is-visible' : ''}`}
              style={{
                padding: '1.35rem',
                transitionDelay: `${Math.min(idx * 45, 280)}ms`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.9rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.85rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.32rem 0.62rem',
                      borderRadius: '7px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'var(--blue-cyan)',
                      background: 'rgba(14, 165, 233, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.28)',
                    }}
                  >
                    {tech.code}
                  </span>

                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {tech.category}
                  </span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    margin: '0 0 0.25rem',
                    fontSize: '1.18rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {tech.name}
                </h3>

                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--blue-ice)',
                    marginBottom: '0.55rem',
                  }}
                >
                  {tech.focus}
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: '0.87rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stack-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.1rem;
        }
      `}</style>
    </section>
  );
}
