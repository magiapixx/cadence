import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import {
  MEDIA_ASSETS,
  TESTIMONIALS,
  TOTAL_TESTIMONIALS_DISPLAY,
} from '../utils/grangerData';
import { cycleIndex, formatCounterRatio } from '../utils/grangerState';
import { useSectionAppear } from '../utils/useSectionAppear';
import { requestBooking } from '../utils/siteEvents';

interface TestimonialsSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const AUTO_PLAY_DURATION = 4.2;

export function TestimonialsSection({ onOpenBooking }: TestimonialsSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;
  const [activeIndex, setActiveIndex] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const racketImgRef = useRef<HTMLImageElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const leftCardHeaderRef = useRef<HTMLDivElement | null>(null);
  const leftCardContentRef = useRef<HTMLDivElement | null>(null);
  const leftCardFooterRef = useRef<HTMLDivElement | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const arrowRef = useRef<SVGSVGElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const isTransitioningRef = useRef(false);
  const isHoveredRef = useRef(false);

  useSectionAppear({
    sectionRef,
    imageRefs: [racketImgRef],
    textRefs: [
      headerRef,
      leftCardHeaderRef,
      leftCardContentRef,
      leftCardFooterRef,
      cardRef,
    ],
    start: 'top 82%',
  });

  const current = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  const startProgressAnimation = () => {
    progressTweenRef.current?.kill();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !progressCircleRef.current) return;

    gsap.set(progressCircleRef.current, { strokeDashoffset: CIRCUMFERENCE });

    progressTweenRef.current = gsap.to(progressCircleRef.current, {
      strokeDashoffset: 0,
      duration: AUTO_PLAY_DURATION,
      ease: 'none',
      onComplete: () => {
        triggerAdvance();
      },
    });

    if (isHoveredRef.current) {
      progressTweenRef.current.pause();
    }
  };

  const triggerAdvance = () => {
    if (isTransitioningRef.current || !cardRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    progressTweenRef.current?.kill();

    if (prefersReducedMotion) {
      setActiveIndex((prev) => cycleIndex(prev, 1, TESTIMONIALS.length));
      setEpoch((e) => e + 1);
      return;
    }

    isTransitioningRef.current = true;
    const targets = cardRef.current.querySelectorAll<HTMLElement>('[data-testimonial-anim]');

    if (!targets.length) {
      setActiveIndex((prev) => cycleIndex(prev, 1, TESTIMONIALS.length));
      setEpoch((e) => e + 1);
      isTransitioningRef.current = false;
      return;
    }

    gsap.killTweensOf(targets);

    // 1. Transition Out (matching FeaturesSection transition)
    gsap.to(targets, {
      opacity: 0,
      y: -8,
      scale: 0.97,
      duration: 0.16,
      stagger: 0.018,
      ease: 'power2.in',
      onComplete: () => {
        setActiveIndex((prev) => cycleIndex(prev, 1, TESTIMONIALS.length));
        setEpoch((e) => e + 1);
      },
    });
  };

  useLayoutEffect(() => {
    if (epoch === 0 || !cardRef.current) return;

    const targets = cardRef.current.querySelectorAll<HTMLElement>('[data-testimonial-anim]');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(targets, { opacity: 1, clearProps: 'transform' });
      isTransitioningRef.current = false;
      return;
    }

    gsap.killTweensOf(targets);

    // 2. Transition In (matching FeaturesSection transition)
    gsap.fromTo(
      targets,
      { opacity: 0, y: 10, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.28,
        stagger: 0.035,
        ease: 'power3.out',
        clearProps: 'transform',
        onComplete: () => {
          isTransitioningRef.current = false;
          startProgressAnimation();
        },
      }
    );

    // Button pulse & arrow slide feedback
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.92 },
        { scale: 1, duration: 0.25, ease: 'back.out(2)' }
      );
    }
    if (arrowRef.current) {
      gsap.fromTo(
        arrowRef.current,
        { x: -4, opacity: 0.7 },
        { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
    }
  }, [epoch]);

  useEffect(() => {
    startProgressAnimation();
    return () => {
      progressTweenRef.current?.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setIsPaused(true);
    progressTweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    setIsPaused(false);
    if (!isTransitioningRef.current) {
      progressTweenRef.current?.resume();
    }
  };

  const handleNext = () => {
    if (isTransitioningRef.current) return;
    triggerAdvance();
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-2 lg:py-4"
    >
      {/* Section Header */}
      <div ref={headerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
        <h2 className="lg:col-span-8 font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0E]">
          What{' '}
          <span className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-black/10">
            <img
              src={MEDIA_ASSETS.greenCourt}
              alt="Tennis court"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </span>{' '}
          people are honestly saying right now
        </h2>

        <div className="lg:col-span-4 lg:text-right">
          <p className="text-xs font-semibold tracking-wide text-slate-600">
            Testimonial
          </p>
          <p className="mt-1 text-sm text-slate-500">Verified Member Stories</p>
        </div>
      </div>

      {/* Two-Column Card Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Single Session Booking Card */}
        <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden min-h-[380px] text-white p-8 sm:p-10 flex flex-col justify-between">
          <img
            ref={racketImgRef}
            src={MEDIA_ASSETS.racketSky}
            alt="Tennis racket framing tennis balls against blue sky"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/80"
          />

          <div ref={leftCardHeaderRef} className="relative z-10 flex items-start justify-between gap-4 text-xs font-semibold text-white">
            <div className="space-y-1">
              <p>Professional Trainer · Court Gear Included</p>
            </div>
            <p className="tabular-nums tracking-wide uppercase">APR — MAY 2026</p>
          </div>

          <div ref={leftCardContentRef} className="relative z-10 my-auto py-8 text-center">
            <h3 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
              Single Session
            </h3>
            <p className="mt-2 text-sm text-white/90">
              Individualized Training — Beginner to Competitive
            </p>
            <div className="mt-5 inline-flex items-baseline gap-1.5 bg-white text-[#0B0C0E] px-5 py-2.5 rounded-full shadow-sm">
              <span className="font-display text-xl font-bold tabular-nums">$99</span>
              <span className="text-xs text-slate-500">/ Session</span>
            </div>
          </div>

          <div ref={leftCardFooterRef} className="relative z-10 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
              Full Game Pass
            </span>
            <button
              type="button"
              onClick={() => openBooking('Single Session ($99)')}
              aria-label="Book Single Session"
              className="w-12 h-12 rounded-full bg-white text-[#0B0C0E] flex items-center justify-center hover:bg-[#FF5400] hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Quote Card with Auto-play & FeaturesSection-style Transition */}
        <div
          ref={cardRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-5 bg-white rounded-[28px] p-8 sm:p-10 border border-black/6 flex flex-col justify-between min-h-[380px]"
        >
          <div>
            <div className="flex items-center justify-between mb-8">
              <p
                data-testimonial-anim="counter"
                className="text-xs font-semibold text-slate-500 tabular-nums"
                data-testid="testimonial-counter"
              >
                {formatCounterRatio(activeIndex, TOTAL_TESTIMONIALS_DISPLAY, false)}
              </p>
              {isPaused && (
                <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  Paused
                </span>
              )}
            </div>

            <blockquote
              data-testimonial-anim="quote"
              className="font-display text-2xl sm:text-[26px] font-medium leading-[1.35] tracking-tight text-[#0B0C0E]"
            >
              “{current.quote}”
            </blockquote>

            <div
              data-testimonial-anim="rating"
              className="mt-6 flex items-center gap-2"
            >
              <div
                className="flex items-center gap-0.5 text-[#FF5400]"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-4 h-4 fill-[#FF5400] text-[#FF5400]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#0B0C0E] tabular-nums ml-1">
                {current.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-black/8 flex items-center justify-between gap-4">
            <div data-testimonial-anim="author">
              <p className="font-display text-base font-semibold text-[#0B0C0E]">
                {current.author}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{current.role}</p>
            </div>

            {/* Next Button with Circular Progress Countdown */}
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <circle
                  cx="24"
                  cy="24"
                  r={RADIUS}
                  fill="none"
                  stroke="#FF5400"
                  strokeOpacity="0.2"
                  strokeWidth="2"
                />
                <circle
                  ref={progressCircleRef}
                  cx="24"
                  cy="24"
                  r={RADIUS}
                  fill="none"
                  stroke="#FF5400"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: CIRCUMFERENCE,
                    strokeDashoffset: CIRCUMFERENCE,
                  }}
                />
              </svg>

              <button
                ref={buttonRef}
                type="button"
                onClick={handleNext}
                onFocus={handleMouseEnter}
                onBlur={handleMouseLeave}
                aria-label="Next testimonial (auto-advancing)"
                className="w-10 h-10 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
              >
                <ArrowRight ref={arrowRef} className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
