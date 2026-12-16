import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseSectionAppearOptions {
  sectionRef: React.RefObject<HTMLElement | null>;
  imageRefs?: Array<React.RefObject<HTMLElement | null> | HTMLElement | null>;
  textRefs: Array<React.RefObject<HTMLElement | null> | HTMLElement | null>;
  start?: string;
}

export function useSectionAppear({
  sectionRef,
  imageRefs = [],
  textRefs = [],
  start = 'top 82%',
}: UseSectionAppearOptions) {
  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const validImages = imageRefs
      .map((r) => (r && 'current' in r ? r.current : r))
      .filter((el): el is HTMLElement => Boolean(el));

    const validTexts = textRefs
      .map((r) => (r && 'current' in r ? r.current : r))
      .filter((el): el is HTMLElement => Boolean(el));

    if (prefersReducedMotion) {
      if (validImages.length) {
        gsap.set(validImages, { scale: 1, opacity: 1, clearProps: 'transform' });
      }
      if (validTexts.length) {
        gsap.set(validTexts, { opacity: 1, y: 0, clearProps: 'transform' });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start,
          once: true,
        },
      });

      // 1. Initial zoom-out effect on the section's background/featured images
      if (validImages.length > 0) {
        tl.fromTo(
          validImages,
          { scale: 1.22, opacity: 0.88 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      // 2. Delayed appearance of texts & cards (matching Hero & Program sections)
      if (validTexts.length > 0) {
        tl.fromTo(
          validTexts,
          {
            opacity: 0,
            y: 32,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.6'
        );
      }
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, [sectionRef, start]);
}
