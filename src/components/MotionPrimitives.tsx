import { useEffect, useRef, useState, type ReactNode } from 'react';
import { isMotionDisabled } from '../utils/motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'rise' | 'clip';
}

export function useInView(
  options: { threshold?: number; rootMargin?: string } = {}
) {
  const { threshold = 0.08, rootMargin = '0px 0px -36px 0px' } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isMotionDisabled()) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'rise',
}: ScrollRevealProps) {
  const { ref, inView: revealed } = useInView();

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`${variant === 'clip' ? 'scroll-reveal-clip' : 'scroll-reveal'} ${className}`}
    >
      {children}
    </div>
  );
}

export function useParallaxOffset(speed = 0.08): number {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = isMotionDisabled();
    if (prefersReducedMotion) return;

    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setOffset(window.scrollY * speed);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return offset;
}
