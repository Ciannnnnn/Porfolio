import { useEffect, useRef, useState } from 'react';
import { Mail, ExternalLink, Send, Facebook, Loader2, Check, AlertCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const REQUEST_TIMEOUT_MS = 20000;
const SLOW_NETWORK_NOTICE_MS = 4000;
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
  const isSubmittingRef = useRef(false);
  const timersRef = useRef({ slowNotice: null, resetSuccess: null });
  const abortControllerRef = useRef(null);

  const clearTimers = () => {
    if (timersRef.current.slowNotice) {
      window.clearTimeout(timersRef.current.slowNotice);
      timersRef.current.slowNotice = null;
    }
    if (timersRef.current.resetSuccess) {
      window.clearTimeout(timersRef.current.resetSuccess);
      timersRef.current.resetSuccess = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimers();
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Synchronous guard prevents double-clicks or rapid Enter presses before React re-renders
    if (isSubmittingRef.current) return;

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setSubmissionStatus({
        type: 'error',
        message: 'Email sending is not configured yet. Please use the Send Email button instead.',
      });
      return;
    }

    isSubmittingRef.current = true;
    clearTimers();
    setSubmissionStatus({ type: 'sending', message: 'Sending your message...' });

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    timersRef.current.slowNotice = window.setTimeout(() => {
      if (isSubmittingRef.current) {
        setSubmissionStatus({
          type: 'sending',
          message: 'Still sending — hang tight on a slow connection...',
        });
      }
    }, SLOW_NETWORK_NOTICE_MS);

    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          service_id: emailJsConfig.serviceId,
          template_id: emailJsConfig.templateId,
          user_id: emailJsConfig.publicKey,
          template_params: {
            from_name: senderName.trim(),
            from_email: senderEmail.trim(),
            reply_to: senderEmail.trim(),
            subject: subject.trim(),
            message: message.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`EmailJS returned HTTP ${response.status}.`);
      }

      setSubmissionStatus({ type: 'success', message: 'Message delivered! Thanks for reaching out.' });
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');

      timersRef.current.resetSuccess = window.setTimeout(() => {
        setSubmissionStatus((prev) =>
          prev.type === 'success' ? { type: 'idle', message: '' } : prev
        );
      }, 3600);
    } catch (error) {
      const timedOut = error?.name === 'AbortError';
      console.error('Unable to send contact form email:', error);
      setSubmissionStatus({
        type: 'error',
        message: timedOut
          ? 'Connection timed out. Please try again or use the Send Email button.'
          : 'Your message could not be sent. Please try again or use the Send Email button.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      if (timersRef.current.slowNotice) {
        window.clearTimeout(timersRef.current.slowNotice);
        timersRef.current.slowNotice = null;
      }
      abortControllerRef.current = null;
      isSubmittingRef.current = false;
    }
  };

  const isSending = submissionStatus.type === 'sending';
  const isSuccess = submissionStatus.type === 'success';
  const isError = submissionStatus.type === 'error';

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
            aria-busy={isSending}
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
                  disabled={isSending}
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
                  disabled={isSending}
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
                disabled={isSending}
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
                disabled={isSending}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="tech-input"
                style={{ resize: 'vertical', minHeight: '110px' }}
              />
            </label>

            {submissionStatus.message && (
              <div
                role={isError ? 'alert' : 'status'}
                aria-live="polite"
                className={`dispatch-status ${isError ? 'is-error' : isSuccess ? 'is-success' : 'is-sending'}`}
              >
                {isSending && <Loader2 size={15} className="dispatch-spin" />}
                {isSuccess && <Check size={15} className="dispatch-check" />}
                {isError && <AlertCircle size={15} />}
                <span>{submissionStatus.message}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="submit"
                className={`btn-primary dispatch-btn ${isSending ? 'is-sending' : ''} ${isSuccess ? 'is-success' : ''}`}
                disabled={isSending}
                aria-disabled={isSending}
              >
                <span className="dispatch-btn-shimmer" aria-hidden="true" />
                <span className="dispatch-btn-content">
                  <span className="dispatch-btn-icon" aria-hidden="true">
                    {isSending ? (
                      <Loader2 size={15} className="dispatch-spin" />
                    ) : isSuccess ? (
                      <Check size={15} className="dispatch-check" />
                    ) : (
                      <Send size={15} className="dispatch-plane" />
                    )}
                  </span>
                  <span>
                    {isSending ? 'Sending...' : isSuccess ? 'Message Sent' : 'Send Message'}
                  </span>
                </span>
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
        .tech-input:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
        .dispatch-btn {
          position: relative;
          overflow: hidden;
          min-width: 162px;
          justify-content: center;
          transition:
            transform 0.25s var(--ease-out-expo),
            box-shadow 0.25s var(--ease-out-expo),
            background 0.35s ease,
            border-color 0.35s ease,
            opacity 0.2s ease;
        }
        .dispatch-btn-content {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
        }
        .dispatch-btn-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .dispatch-plane {
          transition: transform 0.3s var(--ease-out-expo);
        }
        .dispatch-btn:hover:not(:disabled) .dispatch-plane {
          transform: translate(2px, -2px) rotate(-6deg);
        }
        .dispatch-btn-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.28) 50%,
            transparent 80%
          );
          transform: translateX(-120%);
          opacity: 0;
          pointer-events: none;
        }
        .dispatch-btn.is-sending {
          cursor: wait;
          opacity: 0.92;
          transform: none;
        }
        .dispatch-btn.is-sending .dispatch-btn-shimmer {
          opacity: 1;
          animation: dispatchShimmer 1.35s ease-in-out infinite;
        }
        .dispatch-btn.is-success {
          background: linear-gradient(135deg, #059669 0%, #10b981 100%);
          border-color: rgba(110, 231, 183, 0.45);
          box-shadow: 0 10px 26px -6px rgba(16, 185, 129, 0.5);
        }
        .dispatch-spin {
          animation: dispatchSpin 0.85s linear infinite;
        }
        .dispatch-check {
          animation: dispatchPop 0.38s cubic-bezier(0.22, 1.4, 0.36, 1);
        }
        .dispatch-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.62rem 0.9rem;
          border-radius: 10px;
          font-size: 0.84rem;
          line-height: 1.45;
          animation: dispatchFadeUp 0.25s var(--ease-out-expo);
        }
        .dispatch-status.is-sending {
          color: var(--blue-ice);
          background: rgba(14, 165, 233, 0.1);
          border: 1px solid rgba(56, 189, 248, 0.26);
        }
        .dispatch-status.is-success {
          color: #34d399;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(52, 211, 153, 0.32);
        }
        .dispatch-status.is-error {
          color: #f87171;
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.32);
        }
        :root[data-theme='light'] .dispatch-status.is-success {
          color: #047857;
          background: rgba(16, 185, 129, 0.12);
        }
        :root[data-theme='light'] .dispatch-status.is-error {
          color: #b91c1c;
          background: rgba(239, 68, 68, 0.1);
        }
        @keyframes dispatchShimmer {
          from {
            transform: translateX(-120%);
          }
          to {
            transform: translateX(120%);
          }
        }
        @keyframes dispatchSpin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes dispatchPop {
          0% {
            opacity: 0;
            transform: scale(0.55);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes dispatchFadeUp {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .dispatch-btn-shimmer,
          .dispatch-spin,
          .dispatch-check,
          .dispatch-status {
            animation: none;
          }
          .dispatch-plane {
            transition: none;
          }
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
