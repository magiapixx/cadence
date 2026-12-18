import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, MapPin, Radio, Ticket } from 'lucide-react';
import { UPCOMING_PROGRAMS, type ProgramCategory } from '../utils/grangerData';
import {
  cycleIndex,
  filterProgramsByCategory,
  formatTwoDigitIndex,
} from '../utils/grangerState';
import { requestBooking } from '../utils/siteEvents';

gsap.registerPlugin(ScrollTrigger);

interface ProgramSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

export function ProgramSection({ onOpenBooking }: ProgramSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;
  const [activeCategory, setActiveCategory] = useState<ProgramCategory | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [transitionEpoch, setTransitionEpoch] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const venueImgRef = useRef<HTMLImageElement | null>(null);
  const topRowRef = useRef<HTMLDivElement | null>(null);
  const headlineRowRef = useRef<HTMLDivElement | null>(null);
  const counterColRef = useRef<HTMLDivElement | null>(null);
  const coachCardRef = useRef<HTMLDivElement | null>(null);
  const venueContentRef = useRef<HTMLDivElement | null>(null);

  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);
  const directionRef = useRef<1 | -1>(1);
  const pendingIndexRef = useRef<number | null>(null);
  const isTransitioningOutRef = useRef<boolean>(false);

  const visiblePrograms = filterProgramsByCategory(UPCOMING_PROGRAMS, activeCategory);
  const safeIndex = activeIndex % Math.max(visiblePrograms.length, 1);
  const currentProgram = visiblePrograms[safeIndex] ?? UPCOMING_PROGRAMS[0];

  useEffect(() => {
    return () => {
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

    const dir = directionRef.current;
    transitionTlRef.current?.kill();
    gsap.killTweensOf(targets);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(targets, { clearProps: 'transform' });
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

    transitionTlRef.current = tl;
  }, [transitionEpoch]);

  const animateSwitch = (delta: 1 | -1) => {
    const total = visiblePrograms.length;
    if (total <= 1) return;

    directionRef.current = delta;
    const baseIndex = pendingIndexRef.current !== null ? pendingIndexRef.current : safeIndex;
    const nextIdx = cycleIndex(baseIndex, delta, total);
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
      x: delta * -18,
      scale: 0.98,
      duration: 0.18,
      stagger: 0.025,
      ease: 'power2.in',
    });

    transitionTlRef.current = tl;
  };

  const handleCategoryChange = (cat: ProgramCategory) => {
    transitionTlRef.current?.kill();
    pendingIndexRef.current = null;
    isTransitioningOutRef.current = false;
    if (sectionRef.current) {
      const targets = sectionRef.current.querySelectorAll<HTMLElement>('[data-program-anim]');
      gsap.killTweensOf(targets);
      gsap.set(targets, { opacity: 1, x: 0, scale: 1, clearProps: 'transform' });
    }
    setActiveCategory((prev) => (prev === cat ? 'all' : cat));
    setActiveIndex(0);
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
      className="bg-white rounded-[28px] lg:rounded-[36px] p-8 sm:p-12 lg:p-16 border border-black/6 overflow-x-clip"
    >
      {/* Top Row: Filter Buttons & Kicker */}
      <div ref={topRowRef} className="flex flex-wrap items-center justify-between gap-6 mb-10">
        <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Competition formats">
          <button
            type="button"
            aria-pressed={activeCategory === 'knockout'}
            onClick={() => handleCategoryChange('knockout')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
              activeCategory === 'knockout'
                ? 'bg-[#0B0C0E] text-white'
                : 'bg-[#F5F6F8] text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            Knockout Brackets
          </button>
          <button
            type="button"
            aria-pressed={activeCategory === 'league'}
            onClick={() => handleCategoryChange('league')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
              activeCategory === 'league'
                ? 'bg-[#0B0C0E] text-white'
                : 'bg-[#F5F6F8] text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            League Circuits
          </button>
        </div>

        <p className="text-xs font-semibold tracking-wide text-slate-600">
          Sports Competitions
        </p>
      </div>

      {/* Headline Row */}
      <div ref={headlineRowRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
        <h2 className="lg:col-span-8 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0E]">
          Compete in{' '}
          <span
            data-program-anim="pill"
            className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-black/10"
          >
            <img
              src={currentProgram.image}
              alt={currentProgram.partnerTitle}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </span>{' '}
          curated sports competitions.
        </h2>
        <p className="lg:col-span-4 text-sm sm:text-base text-slate-600 leading-relaxed lg:text-right max-w-[290px] lg:ml-auto">
          Choose your division, lock in your entry pass, and take the court.
        </p>
      </div>

      {/* Bottom 3-Column Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Counter + Carousel Controls */}
        <div ref={counterColRef} className="lg:col-span-3 flex flex-col justify-between gap-8 py-2">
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
                /{visiblePrograms.length}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Competition Format
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous competition"
              className="w-12 h-12 rounded-full border border-black/12 bg-white text-[#0B0C0E] flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next competition"
              className="w-12 h-12 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Middle Dark Coach Card */}
        <div
          ref={coachCardRef}
          data-program-anim="coach-card"
          className="lg:col-span-4 rounded-[24px] bg-[#09090B] text-white p-8 flex flex-col justify-between min-h-[260px]"
        >
          <div className="space-y-4" data-coach-card-reveal>
            <p className="font-display text-2xl font-medium leading-[1.28] tracking-tight">
              {currentProgram.coachHeadline}
            </p>
            <p className="text-xs text-white/60">
              {currentProgram.formatDetails}
            </p>
          </div>

          <div
            className="mt-8 flex items-center justify-between gap-4 pt-5 border-t border-white/12"
            data-coach-card-reveal
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
              <Radio className="w-3.5 h-3.5 text-[#FF5400]" aria-hidden="true" />
              Open Registration
            </span>
            <button
              type="button"
              onClick={() => openBooking(`${currentProgram.partnerTitle} (${currentProgram.entryPrice})`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white hover:text-[#09090B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Ticket className="w-3 h-3" aria-hidden="true" />
              {currentProgram.ctaLabel}
            </button>
          </div>
        </div>

        {/* Right Court Partner Photography Card */}
        <div
          className="lg:col-span-5 relative rounded-[24px] overflow-hidden min-h-[280px] text-white flex flex-col justify-between p-7"
        >
          <img
            ref={venueImgRef}
            src={currentProgram.image}
            alt={`${currentProgram.partnerTitle} venue`}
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
            className="relative z-10 flex flex-col justify-between h-full min-h-[226px]"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-semibold tracking-wide text-white/90">
                {currentProgram.venueLabel}
              </span>
              <div className="bg-white/95 text-[#0B0C0E] rounded-xl px-3.5 py-2 text-right">
                <p className="font-display text-lg font-bold leading-none tabular-nums">
                  {currentProgram.entryPrice}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">{currentProgram.entryLabel}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-white/85 tabular-nums mb-1">
                {currentProgram.bracketInfo}
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-tight leading-tight">
                {currentProgram.partnerTitle}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/80">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {currentProgram.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
