import { useState } from 'react';
import { Mail, ExternalLink, Send, Facebook } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export default function Contact() {
  const [ref, visible] = useReveal();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState({ type: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setSubmissionStatus({
        type: 'error',
        message: 'Email sending is not configured yet. Please use the Send Email button instead.',
      });
      return;
    }

    setSubmissionStatus({ type: 'sending', message: 'Sending your message...' });

    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: emailJsConfig.serviceId,
          template_id: emailJsConfig.templateId,
          user_id: emailJsConfig.publicKey,
          template_params: {
            from_name: senderName,
            from_email: senderEmail,
            reply_to: senderEmail,
            subject,
            message,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`EmailJS returned HTTP ${response.status}.`);
      }

      setSubmissionStatus({ type: 'success', message: 'Your message was sent successfully.' });
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      console.error('Unable to send contact form email:', error);
      setSubmissionStatus({
        type: 'error',
        message: 'Your message could not be sent. Please try again or use the Send Email button.',
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <div className={`section-header reveal ${visible ? 'is-visible' : ''}`}>
          <div className="section-index">05 // Contact</div>
          <h2 className="section-title">Let&apos;s Build Something Together</h2>
          <p className="section-subtitle">
            Reach out for OJT/internships, software collaborations, or hackathon teams.
          </p>
        </div>

        <div className="contact-grid">
          {/* Direct Channels */}
          <div
            className={`reveal reveal-delay-1 ${visible ? 'is-visible' : ''}`}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {/* Gmail Card */}
            <div className="tech-panel" style={{ padding: '1.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '9px',
                      background: 'rgba(14, 165, 233, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      color: 'var(--blue-cyan)',
                    }}
                  >
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      EMAIL / GMAIL
                    </div>
                    <div className="font-display" style={{ fontWeight: 600, fontSize: '1.05rem' }}>
                      {PROFILE.contacts.email}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
                <a
                  href={`mailto:${PROFILE.contacts.email}`}
                  className="btn-primary"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
                >
                  <Mail size={14} />
                  Send Email
                </a>
              </div>
            </div>

            {/* Facebook Card */}
            <div className="tech-panel" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '9px',
                    background: 'rgba(37, 99, 235, 0.16)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    color: 'var(--blue-cyan)',
                  }}
                >
                  <Facebook size={18} />
                </span>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    FACEBOOK
                  </div>
                  <div className="font-display" style={{ fontWeight: 600, fontSize: '1.05rem' }}>
                    {PROFILE.contacts.facebookHandle}
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.contacts.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
              >
                Open Facebook Profile
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Quick Message Composer */}
          <form
            onSubmit={handleSubmit}
            className={`tech-panel corner-frame reveal reveal-delay-2 ${visible ? 'is-visible' : ''}`}
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--blue-cyan)' }}>
              // QUICK_DISPATCH
            </div>

            <div className="form-row">
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="tech-input"
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  Your Email
                </span>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="tech-input"
                />
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Subject
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="tech-input"
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="tech-input"
                style={{ resize: 'vertical', minHeight: '110px' }}
              />
            </label>

            {submissionStatus.message && (
              <p
                role={submissionStatus.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                style={{
                  margin: 0,
                  color: submissionStatus.type === 'error'
                    ? '#f87171'
                    : submissionStatus.type === 'success'
                      ? '#34d399'
                      : 'var(--text-secondary)',
                }}
              >
                {submissionStatus.message}
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary" disabled={submissionStatus.type === 'sending'}>
                <Send size={15} />
                {submissionStatus.type === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.15fr;
          gap: 1.5rem;
          align-items: stretch;
        }
        .form-row {
          display: flex;
          gap: 0.9rem;
        }
        .tech-input {
          width: 100%;
          padding: 0.72rem 0.9rem;
          border-radius: 9px;
          border: 1px solid var(--border-subtle);
          background: rgba(6, 10, 18, 0.85);
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .tech-input:focus {
          border-color: var(--blue-cyan);
          box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.14);
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .form-row {
            flex-direction: column;
          }
          .contact-grid form,
          .contact-grid > div > div {
            min-width: 0;
          }
          .contact-grid .btn-primary,
          .contact-grid .btn-secondary {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
