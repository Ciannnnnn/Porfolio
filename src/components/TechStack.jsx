import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { TECH_STACK, STACK_CATEGORIES } from '../data/portfolioData';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPaused, setIsPaused] = useState(false);
  const [ref, visible] = useReveal();

  const filteredTech =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  const renderTechCards = (isDuplicate = false) =>
    filteredTech.map((tech) => (
      <article
        key={`${isDuplicate ? 'duplicate-' : ''}${tech.id}`}
        className={`tech-panel stack-card reveal ${visible ? 'is-visible' : ''}`}
        style={{
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '0.9rem',
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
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
      </article>
    ));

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
              background: 'var(--filter-bg)',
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
                  onClick={() => {
                    setActiveCategory(category);
                  }}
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

        <div
          className="stack-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Technical stack"
        >
          <div className="stack-carousel-viewport">
            <div
              className="stack-carousel-track"
              style={{
                animationDuration: `${Math.max(16, filteredTech.length * 4.5)}s`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            >
              <div className="stack-marquee-group">{renderTechCards()}</div>
              <div className="stack-marquee-group" aria-hidden="true">{renderTechCards(true)}</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stack-carousel {
          width: 100%;
        }
        .stack-carousel-viewport {
          overflow: hidden;
        }
        .stack-carousel-track {
          display: flex;
          width: max-content;
          animation: stack-marquee linear infinite;
        }
        .stack-marquee-group {
          display: flex;
          flex: none;
          align-items: stretch;
          gap: 1rem;
          padding-right: 1rem;
        }
        .stack-card {
          flex: 0 0 clamp(240px, 28vw, 320px);
          min-height: 210px;
        }
        @media (max-width: 480px) {
          .stack-card {
            flex-basis: 250px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .stack-carousel-viewport {
            overflow-x: auto;
            scrollbar-width: thin;
          }
          .stack-carousel-track {
            animation: none;
          }
        }
        @keyframes stack-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
