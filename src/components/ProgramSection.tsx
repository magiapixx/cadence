import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, MapPin, Radio, Ticket } from 'lucide-react';
import { SPORT_DISCIPLINES } from '../utils/grangerData';
import {
  cycleIndex,
  formatTwoDigitIndex,
} from '../utils/grangerState';
import { requestBooking } from '../utils/siteEvents';

gsap.registerPlugin(ScrollTrigger);

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const AUTO_PLAY_DURATION = 4.2;

interface ProgramSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

export function ProgramSection({ onOpenBooking }: ProgramSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [transitionEpoch, setTransitionEpoch] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const venueImgRef = useRef<HTMLImageElement | null>(null);
  const topRowRef = useRef<HTMLDivElement | null>(null);
  const headlineRowRef = useRef<HTMLDivElement | null>(null);
  const counterColRef = useRef<HTMLDivElement | null>(null);
  const coachCardRef = useRef<HTMLDivElement | null>(null);
  const venueContentRef = useRef<HTMLDivElement | null>(null);

  const prevButtonRef = useRef<HTMLButtonElement | null>(null);
  const prevArrowRef = useRef<SVGSVGElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextArrowRef = useRef<SVGSVGElement | null>(null);

  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);
  const directionRef = useRef<1 | -1>(1);
  const pendingIndexRef = useRef<number | null>(null);
  const isTransitioningOutRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const isFocusedRef = useRef<boolean>(false);

  const visibleSports = SPORT_DISCIPLINES;
  const safeIndex = activeIndex % Math.max(visibleSports.length, 1);
  const currentSport = visibleSports[safeIndex] ?? SPORT_DISCIPLINES[0];
  const visibleCountRef = useRef<number>(visibleSports.length);
  visibleCountRef.current = visibleSports.length;
  const animateSwitchRef = useRef<(delta: 1 | -1) => void>(() => {});

  useEffect(() => {
    return () => {
      progressTweenRef.current?.kill();
      transitionTlRef.current?.kill();
    };
  }, []);

  // Reveal the venue image and coach card surface before their content appears.
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!sectionRef.current) return;

    if (prefersReducedMotion) {
      if (venueImgRef.current) gsap.set(venueImgRef.current, { scale: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      // 1. Zoom out the venue image and coach card surface.
      const visualElements = [venueImgRef.current, coachCardRef.current].filter(Boolean);
      if (visualElements.length > 0) {
        tl.fromTo(
          visualElements,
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

      const coachCardContent = coachCardRef.current?.querySelectorAll<HTMLElement>(
        '[data-coach-card-reveal]'
      );

      // 2. Reveal the text after the visual elements.
      const textElements = [
        topRowRef.current,
        headlineRowRef.current,
        counterColRef.current,
        venueContentRef.current,
        ...(coachCardContent ? Array.from(coachCardContent) : []),
      ].filter(Boolean);

      if (textElements.length > 0) {
        tl.fromTo(
          textElements,
          {
            opacity: 0,
            y: 32,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.6'
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Carousel transition when switching programs
  useLayoutEffect(() => {
    if (transitionEpoch === 0 || !sectionRef.current) return;

    const targets = sectionRef.current.querySelectorAll<HTMLElement>('[data-program-anim]');
    if (!targets.length) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(targets, { opacity: 1, clearProps: 'transform' });
      return;
    }

    const startProgressAnimation = () => {
      progressTweenRef.current?.kill();

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (
        prefersReducedMotion ||
        !progressCircleRef.current ||
        visibleCountRef.current <= 1
      ) {
        return;
      }

      gsap.set(progressCircleRef.current, { strokeDashoffset: CIRCUMFERENCE });

      progressTweenRef.current = gsap.to(progressCircleRef.current, {
        strokeDashoffset: 0,
        duration: AUTO_PLAY_DURATION,
        ease: 'none',
        onComplete: () => {
          animateSwitchRef.current(1);
        },
      });

      if (isHoveredRef.current || isFocusedRef.current) {
        progressTweenRef.current.pause();
      }
    };

    const dir = directionRef.current;
    transitionTlRef.current?.kill();
    gsap.killTweensOf(targets);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(targets, { clearProps: 'transform' });
        startProgressAnimation();
      },
    });

    // Also zoom out venue image smoothly on carousel switch
    if (venueImgRef.current) {
      tl.fromTo(
        venueImgRef.current,
        { scale: 1.15 },
        { scale: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
        0
      );
    }

    tl.fromTo(
      targets,
      {
        opacity: 0,
        x: dir * 20,
        scale: 0.98,
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.32,
        stagger: 0.035,
        ease: 'power3.out',
      },
      0.05
    );

    const activeBtn = dir === 1 ? nextButtonRef.current : prevButtonRef.current;
    const activeArrow = dir === 1 ? nextArrowRef.current : prevArrowRef.current;

    if (activeBtn) {
      tl.fromTo(
        activeBtn,
        { scale: 0.9 },
        { scale: 1, duration: 0.25, ease: 'back.out(2)', clearProps: 'transform' },
        0
      );
    }

    if (activeArrow) {
      tl.fromTo(
        activeArrow,
        { x: dir * -4, opacity: 0.7 },
        { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out', clearProps: 'transform' },
        0
      );
    }

    transitionTlRef.current = tl;
  }, [transitionEpoch]);

  const startAutoplayProgress = () => {
    progressTweenRef.current?.kill();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
      prefersReducedMotion ||
      !progressCircleRef.current ||
      visibleCountRef.current <= 1
    ) {
      return;
    }

    gsap.set(progressCircleRef.current, { strokeDashoffset: CIRCUMFERENCE });

    progressTweenRef.current = gsap.to(progressCircleRef.current, {
      strokeDashoffset: 0,
      duration: AUTO_PLAY_DURATION,
      ease: 'none',
      onComplete: () => {
        animateSwitchRef.current(1);
      },
    });

    if (isHoveredRef.current || isFocusedRef.current) {
      progressTweenRef.current.pause();
    }
  };

  useEffect(() => {
    startAutoplayProgress();
    return () => {
      progressTweenRef.current?.kill();
    };
  }, []);

  const animateToIndex = (nextIdx: number, dir: 1 | -1) => {
    const total = visibleSports.length;
    if (total <= 1 || nextIdx === safeIndex) return;

    directionRef.current = dir;
    progressTweenRef.current?.kill();
    pendingIndexRef.current = nextIdx;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      pendingIndexRef.current = null;
      isTransitioningOutRef.current = false;
      setActiveIndex(nextIdx);
      return;
    }

    if (isTransitioningOutRef.current) {
      return;
    }

    const targets = sectionRef.current.querySelectorAll<HTMLElement>('[data-program-anim]');
    if (!targets.length) {
      pendingIndexRef.current = null;
      setActiveIndex(nextIdx);
      return;
    }

    transitionTlRef.current?.kill();
    gsap.killTweensOf(targets);
    isTransitioningOutRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioningOutRef.current = false;
        const committedIdx = pendingIndexRef.current ?? nextIdx;
        pendingIndexRef.current = null;
        setActiveIndex(committedIdx);
        setTransitionEpoch((epoch) => epoch + 1);
      },
    });

    tl.to(targets, {
      opacity: 0,
      x: dir * -18,
      scale: 0.98,
      duration: 0.18,
      stagger: 0.025,
      ease: 'power2.in',
    });

    transitionTlRef.current = tl;
  };

  const animateSwitch = (delta: 1 | -1) => {
    const total = visibleSports.length;
    if (total <= 1) return;

    const baseIndex = pendingIndexRef.current !== null ? pendingIndexRef.current : safeIndex;
    const nextIdx = cycleIndex(baseIndex, delta, total);
    animateToIndex(nextIdx, delta);
  };

  animateSwitchRef.current = animateSwitch;

  const handleSportSelect = (idx: number) => {
    const currentEffective = pendingIndexRef.current !== null ? pendingIndexRef.current : safeIndex;
    if (idx === currentEffective) return;
    const dir: 1 | -1 = idx > currentEffective ? 1 : -1;
    animateToIndex(idx, dir);
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    progressTweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (!isTransitioningOutRef.current && !isFocusedRef.current) {
      progressTweenRef.current?.resume();
    }
  };

  const handleFocusCapture = () => {
    isFocusedRef.current = true;
    progressTweenRef.current?.pause();
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }
    isFocusedRef.current = false;
    if (!isTransitioningOutRef.current && !isHoveredRef.current) {
      progressTweenRef.current?.resume();
    }
  };

  const handlePrev = () => {
    animateSwitch(-1);
  };

  const handleNext = () => {
    animateSwitch(1);
  };

  return (
    <section
      ref={sectionRef}
      id="program"
      className="bg-white rounded-[28px] lg:rounded-[36px] p-8 sm:p-14 lg:p-20 xl:p-24 border border-black/6 overflow-x-clip"
    >
      {/* Top Row: Sport Selector Pills & Kicker */}
      <div ref={topRowRef} className="flex flex-wrap items-center justify-between gap-6 mb-12 lg:mb-14">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Find your sport list">
          {visibleSports.map((sport, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={sport.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSportSelect(idx)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
                  isSelected
                    ? 'bg-[#0B0C0E] text-white'
                    : 'bg-[#F5F6F8] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {sport.name}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold tracking-wide text-slate-600 whitespace-nowrap">
          02 — FIND YOUR SPORT
        </p>
      </div>

      {/* Headline Row */}
      <div ref={headlineRowRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
        <h2 className="lg:col-span-8 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0E]">
          Move Your Way{' '}
          <span
            data-program-anim="pill"
            className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-black/10"
          >
            <img
              src={currentSport.image}
              alt={currentSport.name}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </span>{' '}
          across every sport you love.
        </h2>
        <p className="lg:col-span-4 text-sm sm:text-base text-slate-600 leading-relaxed lg:text-right max-w-[340px] lg:ml-auto">
          One community. Different ways to move. Find the sport that moves you.
        </p>
      </div>

      {/* Bottom 3-Column Showcase */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
      >
        {/* Counter + Carousel Controls */}
        <div ref={counterColRef} className="lg:col-span-4 flex flex-col justify-between gap-8 py-2">
          <div>
            <div className="flex items-baseline gap-1.5 font-display tabular-nums">
              <span
                data-program-anim="counter"
                data-testid="program-counter-value"
                className="inline-block text-6xl font-semibold tracking-tight text-[#0B0C0E]"
              >
                {formatTwoDigitIndex(safeIndex)}
              </span>
              <span className="text-lg font-medium text-slate-400">
                /{visibleSports.length}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              {currentSport.name}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              ref={prevButtonRef}
              type="button"
              onClick={handlePrev}
              aria-label="Previous sport"
              className="w-11 h-11 rounded-full border border-black/12 bg-white text-[#0B0C0E] flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]"
            >
              <ArrowLeft ref={prevArrowRef} className="w-4 h-4" aria-hidden="true" />
            </button>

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
                ref={nextButtonRef}
                type="button"
                onClick={handleNext}
                aria-label="Next sport (auto-advancing)"
                className="w-10 h-10 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
              >
                <ArrowRight ref={nextArrowRef} className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Equal-Width 9:12 Showcase Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Middle Dark Sport Card */}
          <div
            ref={coachCardRef}
            data-program-anim="coach-card"
            data-testid="program-coach-card"
            className="w-full aspect-[9/12] rounded-[24px] bg-[#09090B] text-white p-6 sm:p-7 xl:p-8 flex flex-col justify-between"
          >
            <div className="space-y-4" data-coach-card-reveal>
              <p className="font-display text-2xl font-medium leading-[1.28] tracking-tight">
                {currentSport.coachHeadline}
              </p>
              <p className="text-xs text-white/60 leading-relaxed">
                {currentSport.formatDetails}
              </p>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/12"
              data-coach-card-reveal
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80 whitespace-nowrap">
                <Radio className="w-3.5 h-3.5 text-[#FF5400]" aria-hidden="true" />
                {currentSport.name}
              </span>
              <button
                type="button"
                onClick={() => openBooking(`Explore Sports — ${currentSport.name}`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF5400] text-xs font-semibold text-white hover:bg-[#E04A00] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
                {currentSport.ctaLabel}
              </button>
            </div>
          </div>

          {/* Right Court Partner Photography Card */}
          <div
            data-testid="program-venue-card"
            className="relative w-full aspect-[9/12] rounded-[24px] overflow-hidden text-white flex flex-col justify-between p-6 sm:p-7 xl:p-8"
          >
            <img
              ref={venueImgRef}
              src={currentSport.image}
              alt={`${currentSport.partnerTitle} venue`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25"
            />

            <div
              ref={venueContentRef}
              data-program-anim="venue-content"
              className="relative z-10 flex flex-col justify-between flex-1 h-full"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-semibold tracking-wide text-white/90">
                  {currentSport.venueLabel}
                </span>
                <div className="bg-white/95 text-[#0B0C0E] rounded-xl px-3.5 py-2 text-right">
                  <p className="font-display text-lg font-bold leading-none tabular-nums">
                    {currentSport.entryBadge}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">{currentSport.entryLabel}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-white/85 tabular-nums mb-1">
                  {currentSport.scheduleInfo}
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight leading-tight">
                  {currentSport.partnerTitle}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/80">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {currentSport.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
