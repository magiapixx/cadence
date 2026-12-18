import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { TESTIMONIALS } from '../utils/grangerData';
import { cycleIndex, getTestimonialTriplet } from '../utils/grangerState';
import { useSectionAppear } from '../utils/useSectionAppear';

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const AUTO_PLAY_DURATION = 4.2;

function StarRow({
  rating,
  sizeClass = 'w-3 h-3',
}: {
  rating: number;
  sizeClass?: string;
}) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#FF5400]"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((starIdx) => (
        <Star
          key={starIdx}
          className={`${sizeClass} fill-[#FF5400] text-[#FF5400]`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState<Record<number, boolean>>({});

  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const prevColRef = useRef<HTMLDivElement | null>(null);
  const quoteColRef = useRef<HTMLDivElement | null>(null);
  const nextCardWrapRef = useRef<HTMLDivElement | null>(null);

  const centerImgRef = useRef<HTMLImageElement | null>(null);
  const nextImgRef = useRef<HTMLImageElement | null>(null);

  const prevButtonRef = useRef<HTMLButtonElement | null>(null);
  const prevArrowRef = useRef<SVGSVGElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextArrowRef = useRef<SVGSVGElement | null>(null);

  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);
  const isTransitioningRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const directionRef = useRef<1 | -1>(1);

  useSectionAppear({
    sectionRef,
    imageRefs: [centerImgRef, nextImgRef],
    textRefs: [headerRef, prevColRef, quoteColRef, nextCardWrapRef],
    start: 'top 82%',
  });

  const { prev: prevItem, current, next: nextItem } = getTestimonialTriplet(
    TESTIMONIALS,
    activeIndex
  );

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
        triggerStep(1);
      },
    });

    if (isHoveredRef.current || isFocusedRef.current) {
      progressTweenRef.current.pause();
    }
  };

  const triggerStep = (delta: 1 | -1) => {
    if (isTransitioningRef.current || !stageRef.current) {
      return;
    }

    directionRef.current = delta;
    progressTweenRef.current?.kill();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setActiveIndex((prev) => cycleIndex(prev, delta, TESTIMONIALS.length));
      setEpoch((e) => e + 1);
      return;
    }

    isTransitioningRef.current = true;
    const targets = stageRef.current.querySelectorAll<HTMLElement>(
      '[data-testimonial-anim]'
    );

    if (!targets.length) {
      setActiveIndex((prev) => cycleIndex(prev, delta, TESTIMONIALS.length));
      setEpoch((e) => e + 1);
      isTransitioningRef.current = false;
      return;
    }

    transitionTlRef.current?.kill();
    gsap.killTweensOf(targets);

    gsap.to(targets, {
      opacity: 0,
      x: delta * -16,
      scale: 0.97,
      duration: 0.16,
      stagger: 0.015,
      ease: 'power2.in',
      onComplete: () => {
        setActiveIndex((prev) => cycleIndex(prev, delta, TESTIMONIALS.length));
        setEpoch((e) => e + 1);
      },
    });
  };

  useLayoutEffect(() => {
    if (epoch === 0 || !stageRef.current) return;

    const targets = stageRef.current.querySelectorAll<HTMLElement>(
      '[data-testimonial-anim]'
    );
    const zoomImgs = stageRef.current.querySelectorAll<HTMLElement>(
      '[data-testimonial-zoom]'
    );

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(targets, { opacity: 1, clearProps: 'transform' });
      gsap.set(zoomImgs, { scale: 1, clearProps: 'transform' });
      isTransitioningRef.current = false;
      return;
    }

    const dir = directionRef.current;
    transitionTlRef.current?.kill();
    gsap.killTweensOf([...targets, ...zoomImgs]);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set([...targets, ...zoomImgs], { clearProps: 'transform' });
        isTransitioningRef.current = false;
        startProgressAnimation();
      },
    });

    if (zoomImgs.length) {
      tl.fromTo(
        zoomImgs,
        { scale: 1.1 },
        { scale: 1, duration: 0.5, ease: 'power3.out' },
        0
      );
    }

    if (targets.length) {
      tl.fromTo(
        targets,
        { opacity: 0, x: dir * 18, scale: 0.97 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.3,
          stagger: 0.03,
          ease: 'power3.out',
        },
        0.04
      );
    }

    const activeBtn = dir === 1 ? nextButtonRef.current : prevButtonRef.current;
    const activeArrow = dir === 1 ? nextArrowRef.current : prevArrowRef.current;

    if (activeBtn) {
      tl.fromTo(
        activeBtn,
        { scale: 0.9 },
        { scale: 1, duration: 0.25, ease: 'back.out(2)' },
        0
      );
    }

    if (activeArrow) {
      tl.fromTo(
        activeArrow,
        { x: dir * -4, opacity: 0.7 },
        { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' },
        0
      );
    }

    transitionTlRef.current = tl;
  }, [epoch]);

  useEffect(() => {
    startProgressAnimation();
    return () => {
      progressTweenRef.current?.kill();
      transitionTlRef.current?.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    progressTweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (!isTransitioningRef.current && !isFocusedRef.current) {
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
    if (!isTransitioningRef.current && !isHoveredRef.current) {
      progressTweenRef.current?.resume();
    }
  };

  const handlePrev = () => {
    if (isTransitioningRef.current) return;
    triggerStep(-1);
  };

  const handleNext = () => {
    if (isTransitioningRef.current) return;
    triggerStep(1);
  };

  const markAvatarFailed = (id: number) => {
    setFailedAvatars((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="bg-[#FAF9F5] rounded-[28px] lg:rounded-[36px] p-8 sm:p-12 lg:p-16 xl:p-20 border border-black/6 overflow-x-clip"
    >
      {/* Top Header */}
      <div
        ref={headerRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-8">
          <p className="text-xs font-medium text-slate-500">
            What members say about us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.08] text-[#0B0C0E] mt-2">
            Reviews from our athletes
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-[440px]">
            Join active members training across 14 partner courts and leagues.
            From single-session coaching cues to weekend recovery clubs, every
            review reflects real court time.
          </p>
        </div>

        <div className="lg:col-span-4 flex lg:justify-end">
          <div className="flex items-start gap-3 max-w-[260px]">
            <span className="w-8 h-8 rounded-full bg-white border border-black/8 flex items-center justify-center shrink-0 text-[#0B0C0E]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <p className="text-xs text-slate-500 leading-snug">
              <span className="font-semibold text-[#0B0C0E]">Verified Club</span>{' '}
              feedback from tournament &amp; pickup sessions.
            </p>
          </div>
        </div>
      </div>

      {/* 3-Column Asymmetric Review Stage */}
      <div
        ref={stageRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        data-testid="testimonial-stage"
        data-active-author={current.author}
      >
        {/* Left Column: Prev Arrow + Previous Athlete Card */}
        <div
          ref={prevColRef}
          className="lg:col-span-3 flex flex-col justify-between gap-6 order-2 lg:order-1"
        >
          <div className="flex justify-start lg:justify-end">
            <button
              ref={prevButtonRef}
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] transition-colors cursor-pointer shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
            >
              <ArrowLeft
                ref={prevArrowRef}
                className="w-4 h-4"
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label={`View previous review from ${prevItem.author}`}
            className="w-full text-left bg-white rounded-[22px] p-4 sm:p-5 shadow-[0_14px_38px_rgba(11,12,14,0.06)] border border-black/5 hover:shadow-[0_18px_42px_rgba(11,12,14,0.1)] transition-shadow duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]"
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 relative flex items-center justify-center">
              {!failedAvatars[prevItem.id] ? (
                <img
                  data-testimonial-anim="prev-img"
                  data-testimonial-zoom="prev"
                  src={prevItem.avatar}
                  alt={prevItem.author}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markAvatarFailed(prevItem.id)}
                  className="w-full h-full object-cover object-top will-change-transform"
                />
              ) : (
                <span className="font-display text-sm font-semibold text-slate-600">
                  {getInitials(prevItem.author)}
                </span>
              )}
            </div>

            <div className="mt-7 flex items-end justify-between gap-2">
              <div data-testimonial-anim="prev-meta" className="min-w-0">
                <p className="font-display text-sm font-semibold text-[#0B0C0E]">
                  {prevItem.author}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {prevItem.role}
                </p>
              </div>

              <div
                data-testimonial-anim="prev-rating"
                className="text-right shrink-0"
              >
                <p className="text-[10px] text-slate-400 mb-0.5">Rating</p>
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-xs font-bold text-[#0B0C0E] tabular-nums">
                    {prevItem.rating.toFixed(1)}
                  </span>
                  <StarRow rating={prevItem.rating} sizeClass="w-2.5 h-2.5" />
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Center Feature: Active Portrait + Quote & Attribution */}
        <div
          ref={quoteColRef}
          className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch"
        >
          <div className="sm:col-span-5 lg:col-span-5 relative rounded-[24px] overflow-hidden aspect-[3/4] sm:aspect-auto sm:min-h-[370px] bg-slate-200 flex items-center justify-center">
            {!failedAvatars[current.id] ? (
              <img
                ref={centerImgRef}
                data-testimonial-anim="center-img"
                data-testimonial-zoom="center"
                src={current.avatar}
                alt={`${current.author} — ${current.role}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => markAvatarFailed(current.id)}
                className="w-full h-full object-cover object-top will-change-transform"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
                <span className="font-display text-3xl font-semibold">
                  {getInitials(current.author)}
                </span>
                <span className="text-xs text-white/70 mt-2">
                  {current.author}
                </span>
              </div>
            )}
          </div>

          <div className="sm:col-span-7 lg:col-span-7 flex flex-col justify-between py-1">
            <blockquote
              data-testimonial-anim="quote"
              className="font-display text-xl lg:text-[20px] font-medium leading-[1.44] tracking-tight text-[#0B0C0E]"
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-8 pt-5 border-t border-black/8 flex items-end justify-between gap-3">
              <div data-testimonial-anim="author" className="min-w-0">
                <p className="font-display text-sm sm:text-base font-semibold text-[#0B0C0E]">
                  {current.author}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {current.role}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="w-px h-8 bg-black/8 shrink-0 hidden sm:block"
              />

              <div
                data-testimonial-anim="rating"
                className="text-right shrink-0"
              >
                <p className="text-[11px] text-slate-400 mb-1">Rating</p>
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="text-xs sm:text-sm font-bold text-[#0B0C0E] tabular-nums">
                    {current.rating.toFixed(1)}
                  </span>
                  <StarRow rating={current.rating} sizeClass="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Next Athlete Dark Card + Auto-Advancing Next Arrow */}
        <div
          ref={nextCardWrapRef}
          className="lg:col-span-3 flex flex-col justify-between gap-6 order-3"
        >
          <button
            type="button"
            onClick={handleNext}
            aria-label={`View next review from ${nextItem.author}`}
            className="relative w-full h-[200px] sm:h-[215px] rounded-[22px] overflow-hidden text-left group cursor-pointer bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]"
          >
            {!failedAvatars[nextItem.id] ? (
              <img
                ref={nextImgRef}
                data-testimonial-anim="next-img"
                data-testimonial-zoom="next"
                src={nextItem.avatar}
                alt={nextItem.author}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => markAvatarFailed(nextItem.id)}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 will-change-transform"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950" />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
            />

            <div className="relative z-10 h-full p-4 flex items-end justify-between gap-2 text-white">
              <div data-testimonial-anim="next-meta" className="min-w-0">
                <p className="font-display text-sm font-semibold text-white">
                  {nextItem.author}
                </p>
                <p className="text-[10.5px] text-white/75 mt-0.5 leading-snug">
                  {nextItem.role}
                </p>
              </div>

              <div
                data-testimonial-anim="next-rating"
                className="text-right shrink-0"
              >
                <p className="text-[10px] text-white/75 mb-0.5">Rating</p>
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-xs font-bold text-white tabular-nums">
                    {nextItem.rating.toFixed(1)}
                  </span>
                  <StarRow rating={nextItem.rating} sizeClass="w-2.5 h-2.5" />
                </div>
              </div>
            </div>
          </button>

          <div className="flex justify-end lg:justify-start">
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
                aria-label="Next testimonial (auto-advancing)"
                className="w-10 h-10 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
              >
                <ArrowRight
                  ref={nextArrowRef}
                  className="w-4 h-4"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
