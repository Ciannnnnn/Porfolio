import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const STATUS_STAGES = [
  { threshold: 0, label: 'Initializing workspace...' },
  { threshold: 30, label: 'Loading systems & stack...' },
  { threshold: 65, label: 'Calibrating interactive grid...' },
  { threshold: 95, label: 'Ready — Welcome.' },
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const dismissedRef = useRef(false);
  const keyHandlerRef = useRef(null);
  const exitTimerRef = useRef(null);

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    progressRef.current = 100;
    setProgress(100);
    setExiting(true);

    if (keyHandlerRef.current) {
      window.removeEventListener('keydown', keyHandlerRef.current);
      keyHandlerRef.current = null;
    }

    exitTimerRef.current = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 560);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      dismiss();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = null;
    let settleTimer = null;
    const startTime = performance.now();
    const duration = 1850;

    const tick = (now) => {
      if (dismissedRef.current) return;
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / duration);
      // Ease-out cubic curve so progress accelerates crisply then settles smoothly
      const eased = 1 - Math.pow(1 - raw, 3);
      const next = Math.max(progressRef.current, Math.round(eased * 100));

      progressRef.current = next;
      setProgress(next);

      if (next < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        settleTimer = window.setTimeout(() => {
          dismiss();
        }, 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };
    keyHandlerRef.current = onKeyDown;
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (keyHandlerRef.current) {
        window.removeEventListener('keydown', keyHandlerRef.current);
        keyHandlerRef.current = null;
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!exiting) return undefined;
    document.body.style.overflow = '';
    return undefined;
  }, [exiting]);

  const handlePointerMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const tiltX = ((e.clientY - rect.height / 2) / rect.height) * -10;
    const tiltY = ((e.clientX - rect.width / 2) / rect.width) * 10;

    el.style.setProperty('--loader-mx', `${x}%`);
    el.style.setProperty('--loader-my', `${y}%`);
    el.style.setProperty('--loader-rx', `${tiltX.toFixed(2)}deg`);
    el.style.setProperty('--loader-ry', `${tiltY.toFixed(2)}deg`);
  };

  const handleCoreBoost = () => {
    setPulseCount((c) => c + 1);
    const boosted = Math.min(100, progressRef.current + 28);
    progressRef.current = boosted;
    setProgress(boosted);
    if (boosted >= 100) {
      dismiss();
    }
  };

  if (done) return null;

  const activeStage =
    [...STATUS_STAGES].reverse().find((stage) => progress >= stage.threshold) || STATUS_STAGES[0];

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Loading portfolio"
      onPointerMove={handlePointerMove}
      className={`preloader-overlay tech-grid-bg ${exiting ? 'is-exiting' : ''}`}
    >
      {/* Interactive cursor-reactive radial light */}
      <div className="preloader-spotlight" aria-hidden="true" />
      <div className="preloader-ambient-orb preloader-ambient-orb-1" aria-hidden="true" />
      <div className="preloader-ambient-orb preloader-ambient-orb-2" aria-hidden="true" />

      <div className="preloader-stage">
        {/* Interactive 3D orbital emblem */}
        <button
          type="button"
          onClick={handleCoreBoost}
          className="preloader-emblem"
          aria-label="Speed up loading and enter portfolio"
          title="Click to boost & enter"
        >
          <span key={pulseCount} className="preloader-ripple" aria-hidden="true" />
          <span className="preloader-ring preloader-ring-outer" aria-hidden="true" />
          <span className="preloader-ring preloader-ring-inner" aria-hidden="true" />
          <span className="preloader-core">
            <span className="preloader-core-dot" aria-hidden="true" />
          </span>
        </button>

        {/* Identity & status */}
        <div className="preloader-identity">
          <div className="preloader-tag font-mono">
            <Sparkles size={12} />
            <span>PORTFOLIO // SYSTEM READY</span>
          </div>
          <h2 className="preloader-name font-display">{PROFILE.name}</h2>
          <p className="preloader-role">{PROFILE.tagline}</p>
        </div>

        {/* Modern progress bar + percentage */}
        <div className="preloader-progress-wrap">
          <div className="preloader-progress-meta font-mono">
            <span>{activeStage.label}</span>
            <span className="preloader-percent">{String(progress).padStart(2, '0')}%</span>
          </div>
          <div
            className="preloader-progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="preloader-progress-fill" style={{ width: `${progress}%` }}>
              <span className="preloader-progress-glow" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Interactive enter / skip control */}
        <button type="button" onClick={dismiss} className="preloader-skip font-mono">
          <span>{progress >= 95 ? 'Enter Portfolio' : 'Tap core or Skip'}</span>
          <ArrowRight size={14} />
        </button>
      </div>

      <style>{`
        .preloader-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          background-color: var(--bg-primary);
          overflow: hidden;
          --loader-mx: 50%;
          --loader-my: 50%;
          --loader-rx: 0deg;
          --loader-ry: 0deg;
          transition:
            opacity 540ms cubic-bezier(0.16, 1, 0.3, 1),
            transform 540ms cubic-bezier(0.16, 1, 0.3, 1),
            filter 540ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .preloader-overlay.is-exiting {
          opacity: 0;
          transform: scale(1.035);
          filter: blur(8px);
          pointer-events: none;
        }
        .preloader-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(
            520px circle at var(--loader-mx) var(--loader-my),
            rgba(56, 189, 248, 0.14) 0%,
            rgba(37, 99, 235, 0.06) 38%,
            transparent 72%
          );
        }
        .preloader-ambient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
          opacity: 0.45;
        }
        .preloader-ambient-orb-1 {
          width: 340px;
          height: 340px;
          top: -80px;
          right: -60px;
          background: rgba(37, 99, 235, 0.25);
          animation: preloaderFloat 7s ease-in-out infinite;
        }
        .preloader-ambient-orb-2 {
          width: 300px;
          height: 300px;
          bottom: -80px;
          left: -60px;
          background: rgba(14, 165, 233, 0.22);
          animation: preloaderFloat 8.5s ease-in-out infinite reverse;
        }
        .preloader-stage {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 420px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.5rem;
          padding: 2.25rem 1.75rem;
          border-radius: 22px;
          background: var(--panel-bg, linear-gradient(180deg, rgba(16, 26, 46, 0.78) 0%, rgba(11, 18, 32, 0.92) 100%));
          border: 1px solid var(--border-tech);
          box-shadow:
            0 28px 70px -24px rgba(2, 8, 23, 0.65),
            0 0 40px -18px rgba(56, 189, 248, 0.25);
          backdrop-filter: blur(18px);
          transform: perspective(900px) rotateX(var(--loader-rx)) rotateY(var(--loader-ry));
          transition: transform 180ms ease-out;
          animation: preloaderPopIn 520ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        :root[data-theme='light'] .preloader-stage {
          box-shadow:
            0 28px 70px -26px rgba(15, 23, 42, 0.22),
            0 0 36px -16px rgba(3, 105, 161, 0.2);
        }
        .preloader-emblem {
          position: relative;
          width: 112px;
          height: 112px;
          border: none;
          padding: 0;
          border-radius: 50%;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .preloader-emblem:hover {
          transform: scale(1.06);
        }
        .preloader-emblem:active {
          transform: scale(0.95);
        }
        .preloader-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          pointer-events: none;
        }
        .preloader-ring-outer {
          border: 2px solid transparent;
          border-top-color: var(--blue-cyan);
          border-right-color: rgba(56, 189, 248, 0.35);
          box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
          animation: preloaderSpin 1.9s linear infinite;
        }
        .preloader-ring-inner {
          inset: 10px;
          border: 2px solid transparent;
          border-bottom-color: var(--blue-cobalt);
          border-left-color: var(--blue-ice);
          animation: preloaderSpin 1.35s linear infinite reverse;
        }
        .preloader-ripple {
          position: absolute;
          inset: 6px;
          border-radius: 50%;
          border: 1.5px solid var(--blue-cyan);
          opacity: 0;
          pointer-events: none;
          animation: preloaderRipple 650ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .preloader-core {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 30% 30%, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.14));
          border: 1px solid rgba(56, 189, 248, 0.38);
          box-shadow: inset 0 0 18px rgba(56, 189, 248, 0.18);
        }
        .preloader-core-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: radial-gradient(circle, #7dd3fc 0%, #38bdf8 55%, #2563eb 100%);
          box-shadow:
            0 0 14px rgba(56, 189, 248, 0.85),
            0 0 28px rgba(37, 99, 235, 0.55);
          animation: preloaderCorePulse 1.8s ease-in-out infinite;
        }
        @keyframes preloaderCorePulse {
          0%, 100% {
            transform: scale(0.92);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }
        .preloader-identity {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
        }
        .preloader-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.28rem 0.7rem;
          border-radius: 999px;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--blue-ice);
          background: rgba(14, 165, 233, 0.1);
          border: 1px solid rgba(56, 189, 248, 0.26);
          margin-bottom: 0.2rem;
        }
        .preloader-name {
          margin: 0;
          font-size: 1.35rem;
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--text-primary);
        }
        .preloader-role {
          margin: 0;
          font-size: 0.84rem;
          color: var(--text-secondary);
        }
        .preloader-progress-wrap {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .preloader-progress-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.72rem;
          color: var(--text-secondary);
        }
        .preloader-percent {
          color: var(--blue-cyan);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .preloader-progress-track {
          position: relative;
          width: 100%;
          height: 6px;
          border-radius: 999px;
          overflow: hidden;
          background: rgba(148, 163, 184, 0.16);
          border: 1px solid var(--border-subtle);
        }
        .preloader-progress-fill {
          position: relative;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--blue-cobalt), var(--blue-electric), var(--blue-cyan));
          transition: width 90ms linear;
        }
        .preloader-progress-glow {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 24px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7));
        }
        .preloader-skip {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.48rem 0.95rem;
          border-radius: 999px;
          border: 1px solid var(--border-tech);
          background: var(--control-bg);
          color: var(--text-secondary);
          font-size: 0.74rem;
          cursor: pointer;
          transition:
            color 200ms ease,
            border-color 200ms ease,
            background-color 200ms ease,
            transform 200ms ease;
        }
        .preloader-skip:hover {
          color: var(--text-primary);
          border-color: var(--blue-cyan);
          background: var(--control-hover-bg);
          transform: translateY(-1px);
        }
        @keyframes preloaderPopIn {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes preloaderSpin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes preloaderRipple {
          0% {
            opacity: 0.85;
            transform: scale(0.85);
          }
          100% {
            opacity: 0;
            transform: scale(1.45);
          }
        }
        @keyframes preloaderFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(14px, -18px, 0);
          }
        }
        @media (max-width: 480px) {
          .preloader-stage {
            padding: 1.75rem 1.25rem;
          }
          .preloader-emblem {
            width: 96px;
            height: 96px;
          }
          .preloader-core {
            width: 62px;
            height: 62px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .preloader-overlay,
          .preloader-stage,
          .preloader-ring-outer,
          .preloader-ring-inner,
          .preloader-core-dot,
          .preloader-ambient-orb-1,
          .preloader-ambient-orb-2 {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
