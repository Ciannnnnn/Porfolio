import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { TECH_STACK } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

export default function TechStack() {
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [ref, visible] = useReveal();

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const pauseTimeoutRef = useRef(null);
  const subpixelRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const pauseTemporarily = (ms = 1400) => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = window.setTimeout(() => {
      setIsPaused(false);
      pauseTimeoutRef.current = null;
    }, ms);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let rafId = null;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const viewport = viewportRef.current;
      const track = trackRef.current;

      if (viewport && track && !isPausedRef.current && !dragStateRef.current.active) {
        const halfWidth = track.scrollWidth / 2;
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;

        if (halfWidth > 0 && maxScroll >= halfWidth - 2) {
          subpixelRef.current += speedPxPerSec * dt;
          if (subpixelRef.current >= 1) {
            const delta = Math.floor(subpixelRef.current);
            subpixelRef.current -= delta;
            viewport.scrollLeft += delta;
          }

          if (viewport.scrollLeft >= halfWidth) {
            viewport.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (pauseTimeoutRef.current) window.clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const handleViewportScroll = () => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const halfWidth = track.scrollWidth / 2;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (halfWidth <= 0 || maxScroll < halfWidth - 2) return;

    if (viewport.scrollLeft >= halfWidth) {
      viewport.scrollLeft -= halfWidth;
    } else if (viewport.scrollLeft <= 0 && dragStateRef.current.active) {
      viewport.scrollLeft += halfWidth;
    }
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: viewport.scrollLeft,
    };
    setIsDragging(true);
    setIsPaused(true);
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!drag.active || !viewport) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 3) {
      drag.moved = true;
    }

    let nextScroll = drag.startScrollLeft - dx;
    if (track) {
      const halfWidth = track.scrollWidth / 2;
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (halfWidth > 0 && maxScroll >= halfWidth - 2) {
        if (nextScroll < 0) {
          nextScroll += halfWidth;
          drag.startX = e.clientX;
          drag.startScrollLeft = nextScroll;
        } else if (nextScroll >= halfWidth) {
          nextScroll -= halfWidth;
          drag.startX = e.clientX;
          drag.startScrollLeft = nextScroll;
        }
      }
    }

    viewport.scrollLeft = nextScroll;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    setIsPaused(false);
  };

  const renderTechCards = (isDuplicate = false) =>
    TECH_STACK.map((tech) => (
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
        onMouseLeave={() => {
          if (!dragStateRef.current.active) setIsPaused(false);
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
              title={tech.name}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: 'rgba(14, 165, 233, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.22)',
              }}
            >
              <TechIcon id={tech.id} size={26} />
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
        <div className={`section-header reveal ${visible ? 'is-visible' : ''}`}>
          <div className="section-index">02 // Technical Stack</div>
          <h2 className="section-title">Languages &amp; Core Technologies</h2>
          <p className="section-subtitle">
            10 technologies spanning web interfaces, backend APIs, Android mobile, and systems programming.
          </p>
        </div>

        <div
          className="stack-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Technical stack"
        >
          <div
            ref={viewportRef}
            className={`stack-carousel-viewport ${isDragging ? 'is-dragging' : ''}`}
            onScroll={handleViewportScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => pauseTemporarily(1400)}
          >
            <div ref={trackRef} className="stack-carousel-track">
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
          overflow-x: auto;
          overflow-y: visible;
          padding-top: 6px;
          padding-bottom: 6px;
          cursor: grab;
          user-select: none;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
        }
        .stack-carousel-viewport::-webkit-scrollbar {
          display: none;
        }
        .stack-carousel-viewport.is-dragging {
          cursor: grabbing;
        }
        .stack-carousel-track {
          display: flex;
          width: max-content;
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
      `}</style>
    </section>
  );
}
