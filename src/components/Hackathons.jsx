import { useState, useEffect } from 'react';
import { FileText, Maximize2, X, Download, Calendar, MapPin, Award, Trophy } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { HACKATHONS } from '../data/portfolioData';

export default function Hackathons() {
  const [ref, visible] = useReveal();
  const [activeAsset, setActiveAsset] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveAsset(null);
    };

    if (!activeAsset) return;

    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeAsset]);

  return (
    <section id="activities" className="section">
      <div className="container" ref={ref}>
        <div className={`section-header reveal ${visible ? 'is-visible' : ''}`}>
          <div className="section-index">03 // Activities &amp; Credentials</div>
          <h2 className="section-title">Competition &amp; Field Experience</h2>
          <p className="section-subtitle">
            Verified participation in regional and collegiate hackathons — building under real deadlines.
          </p>
        </div>

        <div className="hackathons-grid">
          {HACKATHONS.map((item, idx) => (
            <article
              key={item.id}
              className={`tech-panel corner-frame reveal reveal-delay-${idx + 1} ${visible ? 'is-visible' : ''}`}
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Asset Preview Header */}
              <div
                style={{
                  position: 'relative',
                  height: '240px',
                  backgroundColor: 'var(--media-bg)',
                  borderBottom: '1px solid var(--border-subtle)',
                  overflow: 'hidden',
                }}
              >
                {item.assetType === 'image' ? (
                  <img
                    src={item.assetUrl}
                    alt={item.title}
                    className="hackathon-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.75rem',
                      padding: '1.5rem',
                      background:
                        'radial-gradient(circle at top right, rgba(37, 99, 235, 0.24), transparent 60%), linear-gradient(160deg, #0b1324 0%, #060a12 100%)',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(14, 165, 233, 0.14)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: 'var(--blue-cyan)',
                      }}
                    >
                      {item.assetType === 'award' ? <Trophy size={28} /> : <Award size={28} />}
                    </div>
                    <div>
                      <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--blue-cyan)' }}>
                        {item.previewLabel || 'COMPETITION CREDENTIAL'}
                      </div>
                      <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '0.2rem' }}>
                        {item.previewTitle || item.badge}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {item.theme}
                      </div>
                    </div>
                  </div>
                )}

                {/* Year & Badge Pill */}
                <div
                  className="font-mono"
                  style={{
                    position: 'absolute',
                    top: '0.9rem',
                    left: '0.9rem',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: 'var(--control-bg)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    color: 'var(--blue-ice)',
                  }}
                >
                  {item.year} · {item.badge}
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '1.6rem',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={13} color="#38bdf8" />
                      {item.date}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={13} color="#38bdf8" />
                      {item.location}
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{ margin: '0 0 0.45rem', fontSize: '1.25rem', fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>

                  <div
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--blue-cyan)',
                      fontWeight: 500,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {item.organizer}
                  </div>

                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {item.summary}
                  </p>
                </div>

                {/* Action buttons */}
                {(item.assetUrl || item.certificateUrl) && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                    {item.assetUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveAsset(item)}
                        className="btn-primary"
                        style={{ padding: '0.6rem 1.05rem', fontSize: '0.84rem' }}
                      >
                        {item.assetType === 'pdf' ? <FileText size={15} /> : <Maximize2 size={15} />}
                        {item.assetType === 'pdf' ? 'View Certificate (PDF)' : 'Inspect Photo'}
                      </button>
                    )}

                    {item.certificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveAsset({
                            ...item,
                            assetType: 'pdf',
                            assetUrl: item.certificateUrl,
                            badge: 'Certificate of Recognition',
                          })
                        }
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.05rem', fontSize: '0.84rem' }}
                      >
                        <FileText size={15} />
                        View Certificate
                      </button>
                    )}

                    {(item.assetType === 'pdf' || item.certificateUrl) && (
                      <a
                        href={item.assetType === 'pdf' ? item.assetUrl : item.certificateUrl}
                        download={
                          item.assetType === 'pdf'
                            ? item.downloadName || `${item.id}.pdf`
                            : item.certificateDownloadName || `${item.id}-certificate.pdf`
                        }
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.05rem', fontSize: '0.84rem' }}
                      >
                        <Download size={15} />
                        Download PDF
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Lightbox / PDF Viewer */}
      {activeAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAsset.title}
          onClick={() => setActiveAsset(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'var(--modal-overlay)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            className="animate-modal tech-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '920px',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              background: 'var(--modal-bg)',
              borderColor: 'var(--border-tech-strong)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.95rem 1.25rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--blue-cyan)' }}>
                  {activeAsset.year} // {activeAsset.badge}
                </div>
                <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  {activeAsset.title}
                </div>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveAsset(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--control-bg)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ flex: 1, overflow: 'auto', padding: '1rem', background: 'var(--modal-content-bg)' }}>
              {activeAsset.assetType === 'pdf' ? (
                <iframe
                  src={activeAsset.assetUrl}
                  title={activeAsset.title}
                  style={{
                    width: '100%',
                    height: '70vh',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px',
                    backgroundColor: '#fff',
                  }}
                />
              ) : (
                <img
                  src={activeAsset.assetUrl}
                  alt={activeAsset.title}
                  style={{
                    width: '100%',
                    maxHeight: '72vh',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    display: 'block',
                    margin: '0 auto',
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hackathons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        article.tech-panel:hover .hackathon-img {
          transform: scale(1.04);
        }
        @media (max-width: 1024px) {
          .hackathons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 720px) {
          .hackathons-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .hackathons-grid article > div:first-child {
            height: 210px;
          }
        }
      `}</style>
    </section>
  );
}
