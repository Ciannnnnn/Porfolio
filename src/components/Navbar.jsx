import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useScrollProgress } from '../hooks/useReveal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Activities', href: '#activities' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
        backgroundColor: scrolled ? 'var(--header-scrolled)' : 'var(--header-base)',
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
          aria-label="Back to top"
          style={{
            textDecoration: 'none',
            color: 'var(--text-primary)',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
            position: 'absolute',
          }}
        />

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
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="nav-mobile-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`nav-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        style={{
          maxHeight: menuOpen ? '340px' : '0px',
          opacity: menuOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
          backgroundColor: 'var(--drawer-bg)',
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
        .theme-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 8px;
          border: 1px solid var(--border-tech);
          background: var(--bg-surface);
          color: var(--text-primary);
          cursor: pointer;
        }
        .nav-mobile-actions {
          display: none;
          align-items: center;
          gap: 0.6rem;
        }
        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          margin-left: auto;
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
          background: var(--bg-surface);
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
          .nav-mobile-actions {
            display: inline-flex;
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
