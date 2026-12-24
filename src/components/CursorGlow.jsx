import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let rafId = null;
    let fadeTimeout = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.setProperty('--glow-x', `${currentX}px`);
      el.style.setProperty('--glow-y', `${currentY}px`);

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = window.requestAnimationFrame(updatePosition);
      } else {
        rafId = null;
      }
    };

    const showAt = (x, y, autoFade = false) => {
      targetX = x;
      targetY = y;
      el.classList.add('is-active');

      if (fadeTimeout) {
        window.clearTimeout(fadeTimeout);
        fadeTimeout = null;
      }

      if (autoFade) {
        fadeTimeout = window.setTimeout(() => {
          el.classList.remove('is-active');
        }, 900);
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      showAt(e.clientX, e.clientY, false);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY, false);
    };

    const handleTouchStart = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY, false);
    };

    const handleTouchEnd = () => {
      if (fadeTimeout) window.clearTimeout(fadeTimeout);
      fadeTimeout = window.setTimeout(() => {
        el.classList.remove('is-active');
      }, 650);
    };

    const handlePointerLeave = () => {
      el.classList.remove('is-active');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fadeTimeout) window.clearTimeout(fadeTimeout);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
