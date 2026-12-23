import { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { useScrollProgress } from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
        backgroundColor: scrolled ? 'rgba(6, 10, 18, 0.84)' : 'rgba(6, 10, 18, 0.3)',
        backdropFilter: scrolled ? 'blur(14px)' : 'blur(6px)',
        borderBottom: scrolled
          ? '1px solid rgba(56, 189, 248, 0.14)'
          : '1px solid transparent',
      }}
    >
      {/* Top scroll progress indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '2px',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #2563eb, #38bdf8)',
          transition: 'width 0.1s linear',
        }}
      />

      <nav
        className="container"
        aria-label="Primary Navigation"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
        }}
      >
        <a
          href="#top"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            color: 'var(--text-primary)',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              background: 'rgba(37, 99, 235, 0.16)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              color: 'var(--blue-cyan)',
            }}
          >
            <Terminal size={17} />
          </span>
          <span className="font-mono" style={{ fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.02em' }}>
            {PROFILE.shortHandle}
            <span style={{ color: 'var(--blue-cyan)' }}>dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="nav-desktop">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ padding: '0.52rem 1rem', fontSize: '0.84rem' }}>
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`nav-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        style={{
          maxHeight: menuOpen ? '340px' : '0px',
          opacity: menuOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
          backgroundColor: 'rgba(11, 18, 32, 0.96)',
          borderBottom: menuOpen ? '1px solid rgba(56, 189, 248, 0.16)' : 'none',
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem 1.5rem 1.4rem' }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: '0.65rem 0.5rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontWeight: 500,
                borderBottom: '1px solid rgba(148, 163, 184, 0.08)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          position: relative;
          transition: color 0.2s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 0%;
          height: 2px;
          background: var(--blue-cyan);
          transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-mobile-toggle {
          display: none;
          background: rgba(16, 26, 46, 0.8);
          border: 1px solid var(--border-tech);
          color: var(--text-primary);
          border-radius: 8px;
          padding: 0.45rem;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .nav-desktop {
            display: none;
          }
          .nav-mobile-toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </header>
  );
}
