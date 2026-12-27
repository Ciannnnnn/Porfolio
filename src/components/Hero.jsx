import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, GraduationCap, Cpu, Volume2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const [heroRef, heroVisible] = useReveal();
  const [typedRole, setTypedRole] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const utteranceRef = useRef(null);
  const roles = ['Full Stack Developer', 'Mobile App Developer', 'Systems Developer', 'Web Developer'];

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setIsSpeaking(false);
  };

  const speakBio = (fromGesture = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!fromGesture && !audioUnlocked) return;

    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    const utterance = new SpeechSynthesisUtterance(PROFILE.bio);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = 'en-US';

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);
  };

  useEffect(() => {
    const unlockAudio = () => {
      setAudioUnlocked(true);
    };

    window.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });
    window.addEventListener('keydown', unlockAudio, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    let timeoutId;
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const typeNextCharacter = () => {
      const role = roles[roleIndex];

      if (!deleting) {
        characterIndex += 1;
        setTypedRole(role.slice(0, characterIndex));
        if (characterIndex === role.length) {
          deleting = true;
          timeoutId = window.setTimeout(typeNextCharacter, 1500);
          return;
        }
      } else {
        characterIndex -= 1;
        setTypedRole(role.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timeoutId = window.setTimeout(typeNextCharacter, 300);
          return;
        }
      }

      timeoutId = window.setTimeout(typeNextCharacter, deleting ? 45 : 75);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 300);
    return () => window.clearTimeout(timeoutId);
  }, []);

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

      <div className="container hero-grid" ref={heroRef}>
        {/* Left Column */}
        <div className={`reveal ${heroVisible ? 'is-visible' : ''}`}>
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
            {typedRole}
            <span className="typewriter-caret" aria-hidden="true">|</span>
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
            <a href="#activities" className="btn-primary">
              View Activities &amp; Work
              <ArrowRight size={17} />
            </a>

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
        <div className={`hero-card-wrap reveal reveal-delay-2 ${heroVisible ? 'is-visible' : ''}`}>
          <div
            className="profile-photo-wrap"
            onMouseEnter={() => speakBio(false)}
            onMouseLeave={stopSpeaking}
            onClick={() => {
              setAudioUnlocked(true);
              if (isSpeaking) stopSpeaking();
              else speakBio(true);
            }}
            role="button"
            tabIndex={0}
            aria-label={isSpeaking ? 'Stop reading bio aloud' : 'Read bio aloud'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setAudioUnlocked(true);
                if (isSpeaking) stopSpeaking();
                else speakBio(true);
              }
            }}
          >
            <span className="profile-photo-spin-border" aria-hidden="true" />
            <div
              className="tech-panel profile-photo-panel"
              style={{
                padding: '0.65rem',
              }}
            >
              <div className="profile-photo-frame">
                <img
                  src={PROFILE.avatarLight}
                  alt="Portrait of John Cian L. Lioc"
                  className="profile-photo profile-photo-light"
                />
                <img
                  src={PROFILE.avatarDark}
                  alt=""
                  aria-hidden="true"
                  className="profile-photo profile-photo-dark"
                />
                <div
                  className={`profile-voice-badge font-mono ${isSpeaking ? 'is-speaking' : ''}`}
                  aria-hidden="true"
                >
                  <Volume2 size={14} />
                  <span>
                    {isSpeaking
                      ? 'Speaking...'
                      : audioUnlocked
                        ? 'Hover to listen'
                        : 'Click to listen'}
                  </span>
                </div>
              </div>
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
        .typewriter-role {
          min-height: 1.8em;
        }
        .profile-photo-wrap {
          position: relative;
          width: 100%;
          max-width: 390px;
          margin: 0 auto;
          border-radius: 22px;
          cursor: pointer;
        }
        .profile-voice-badge {
          position: absolute;
          left: 50%;
          bottom: 0.75rem;
          transform: translateX(-50%) translateY(6px);
          z-index: 3;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem 0.72rem;
          border-radius: 999px;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          color: #f8fafc;
          background: rgba(6, 10, 18, 0.72);
          border: 1px solid rgba(56, 189, 248, 0.38);
          backdrop-filter: blur(8px);
          opacity: 0;
          pointer-events: none;
          white-space: nowrap;
          transition: opacity 250ms ease, transform 250ms ease, border-color 250ms ease;
        }
        .profile-photo-wrap:hover .profile-voice-badge,
        .profile-voice-badge.is-speaking {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        .profile-voice-badge.is-speaking {
          border-color: var(--blue-cyan);
          box-shadow: 0 0 14px rgba(56, 189, 248, 0.35);
        }
        .profile-photo-spin-border {
          position: absolute;
          inset: -2px;
          z-index: 2;
          border-radius: 24px;
          padding: 2.5px;
          overflow: hidden;
          pointer-events: none;
          opacity: 0;
          transition: opacity 320ms ease;
          -webkit-mask:
            linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask:
            linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          mask-composite: exclude;
        }
        .profile-photo-spin-border::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 190%;
          aspect-ratio: 1 / 1;
          transform: translate(-50%, -50%) rotate(0deg);
          background: conic-gradient(
            from 0deg,
            transparent 0deg 35deg,
            var(--blue-cyan) 65deg,
            var(--blue-cobalt) 95deg,
            transparent 125deg 215deg,
            var(--blue-ice) 245deg,
            var(--blue-electric) 275deg,
            transparent 305deg 360deg
          );
          animation: profileBorderSpin 3s linear infinite;
          animation-play-state: paused;
        }
        .profile-photo-wrap:hover .profile-photo-spin-border {
          opacity: 1;
        }
        .profile-photo-wrap:hover .profile-photo-spin-border::before {
          animation-play-state: running;
        }
        .profile-photo-panel {
          position: relative;
          z-index: 1;
          width: 100%;
          margin: 0;
          border-radius: 22px;
          border-color: var(--profile-card-border);
          box-shadow: var(--profile-card-shadow);
        }
        @keyframes profileBorderSpin {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        .profile-photo-frame {
          position: relative;
          overflow: hidden;
          aspect-ratio: 4 / 5;
          border: 1px solid var(--profile-frame-border);
          border-radius: 16px;
          background: var(--profile-matte);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
        }
        .profile-photo {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          filter: saturate(0.96) contrast(1.02);
          transition:
            opacity 450ms ease,
            transform 650ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .profile-photo-dark {
          opacity: 1;
        }
        :root[data-theme='light'] .profile-photo-light {
          opacity: 1;
        }
        :root[data-theme='light'] .profile-photo-dark {
          opacity: 0;
        }
        :root:not([data-theme='light']) .profile-photo-light {
          opacity: 0;
        }
        :root:not([data-theme='light']) .profile-photo-dark {
          opacity: 1;
        }
        .profile-photo-wrap:hover .profile-photo {
          transform: scale(1.025);
        }
        .profile-photo-panel:hover {
          transform: none;
        }
        @media (max-width: 920px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.75rem;
          }
        }
        @media (max-width: 768px) {
          #top {
            padding-top: 6.6rem !important;
            padding-bottom: 3.5rem !important;
          }
          .hero-grid {
            gap: 2.25rem;
          }
          .hero-card-wrap {
            width: 100%;
            display: flex;
            justify-content: center;
          }
          .profile-photo-wrap {
            max-width: 320px;
            margin-inline: auto;
          }
        }
        @media (max-width: 480px) {
          #top .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          #top h1 {
            font-size: 2.25rem !important;
            overflow-wrap: anywhere;
          }
          #top > .hero-grid > div:first-child > p:nth-of-type(1) {
            min-height: 2.2em;
            font-size: 1.05rem !important;
          }
          #top > .hero-grid > div:first-child > p:nth-of-type(2) {
            font-size: 0.94rem;
          }
          #top .btn-primary,
          #top .btn-secondary {
            width: 100%;
            justify-content: center;
            text-align: center;
          }
          #top .hero-card-wrap .tech-panel {
            max-width: 320px;
          }
          .profile-photo-panel {
            border-radius: 19px;
          }
          .profile-photo-wrap {
            border-radius: 19px;
          }
          .profile-photo-spin-border {
            border-radius: 21px;
          }
          .profile-photo-frame {
            border-radius: 14px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .profile-photo {
            transition: none;
          }
          .profile-photo-spin-border::before {
            animation: none;
          }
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
