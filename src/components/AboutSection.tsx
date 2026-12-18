import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_CONTENT } from '../utils/grangerData';
import { formatAnimatedStat, parseStatMetric } from '../utils/grangerState';
import { useSectionAppear } from '../utils/useSectionAppear';
import { requestBooking } from '../utils/siteEvents';

gsap.registerPlugin(ScrollTrigger);

function BasketballIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5v19" />
      <path d="M5.6 5.2a9.5 9.5 0 0 1 0 13.6" />
      <path d="M18.4 5.2a9.5 9.5 0 0 0 0 13.6" />
    </svg>
  );
}

function TennisBallIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M5.6 5C9.2 7.4 10.6 9.7 10.6 12s-1.4 4.6-5 7" />
      <path d="M18.4 5c-3.6 2.4-5 4.7-5 7s1.4 4.6 5 7" />
    </svg>
  );
}

function SoccerBallIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <polygon
        points="12,8.4 15.4,10.9 14.1,14.9 9.9,14.9 8.6,10.9"
        fill="currentColor"
        stroke="none"
      />
      <path d="M12 8.4V2.5" />
      <path d="M15.4 10.9L21 9.1" />
      <path d="M14.1 14.9L17.6 19.7" />
      <path d="M9.9 14.9L6.4 19.7" />
      <path d="M8.6 10.9L3 9.1" />
    </svg>
  );
}

interface AboutSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;

  const sectionRef = useRef<HTMLElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const leftTopBarRef = useRef<HTMLDivElement | null>(null);
  const leftStatCardRef = useRef<HTMLDivElement | null>(null);
  const centerCardRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const leftStatNumRef = useRef<HTMLParagraphElement | null>(null);
  const centerStatNumRef = useRef<HTMLParagraphElement | null>(null);
  const rightStatNumRef = useRef<HTMLParagraphElement | null>(null);
  const darkBarNumRef = useRef<HTMLParagraphElement | null>(null);

  useSectionAppear({
    sectionRef,
    imageRefs: [heroImgRef],
    textRefs: [
      headerRef,
      leftTopBarRef,
      leftStatCardRef,
      centerCardRef,
      rightColRef,
    ],
    start: 'top 82%',
  });

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const statItems = [
      { el: leftStatNumRef.current, raw: ABOUT_CONTENT.leftStatValue },
      { el: centerStatNumRef.current, raw: ABOUT_CONTENT.centerStatValue },
      { el: rightStatNumRef.current, raw: ABOUT_CONTENT.limeStatValue },
      { el: darkBarNumRef.current, raw: ABOUT_CONTENT.darkBarValue },
    ].filter((item): item is { el: HTMLParagraphElement; raw: string } => Boolean(item.el));

    if (!statItems.length) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      statItems.forEach(({ el, raw }) => {
        el.textContent = raw;
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 82%',
          once: true,
        },
      });

      statItems.forEach(({ el, raw }, index) => {
        const { target, suffix } = parseStatMetric(raw);
        const counter = { value: 0 };
        el.textContent = formatAnimatedStat(0, suffix);

        tl.to(
          counter,
          {
            value: target,
            duration: 2.5,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = formatAnimatedStat(counter.value, suffix);
            },
            onComplete: () => {
              el.textContent = raw;
            },
          },
          0.35 + index * 0.14
        );
      });
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-white rounded-[28px] lg:rounded-[36px] p-8 sm:p-14 lg:p-20 xl:p-24 border border-black/6 overflow-x-clip"
    >
      {/* Centered Editorial About Us Header */}
      <div ref={headerRef} className="max-w-3xl mx-auto text-center mb-8 sm:mb-14 lg:mb-20 xl:mb-24">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-500 mb-5">
          {ABOUT_CONTENT.kicker}
        </p>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0E] text-balance">
          New York&apos;s biggest sports community built for{' '}
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center align-middle mx-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF5400] text-white"
          >
            <BasketballIcon className="w-5 h-5" />
          </span>{' '}
          active{' '}
          <span className="text-slate-400">
            and{' '}
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center align-middle mx-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF5400] text-white"
            >
              <TennisBallIcon className="w-5 h-5" />
            </span>{' '}
            connected play
          </span>
        </h2>
      </div>

      {/* 3-Column Bento Grid Matching Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Column 1: Athletic Photography + Floating White Metric Card */}
        <div className="lg:col-span-4 relative rounded-[24px] overflow-hidden min-h-[340px] lg:min-h-[360px] p-5 flex flex-col justify-between bg-[#0B0C0E]">
          <img
            ref={heroImgRef}
            src={ABOUT_CONTENT.heroImage}
            alt={ABOUT_CONTENT.heroImageAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-top will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/25"
          />

          <div ref={leftTopBarRef} className="relative z-10 flex items-center justify-between gap-4">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              cadence
            </span>
            <button
              type="button"
              onClick={() => openBooking('NYC Sports Club Overview')}
              aria-label="Explore Cadence club schedule"
              className="w-9 h-9 rounded-xl bg-white text-[#FF5400] flex items-center justify-center hover:bg-[#FF5400] hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <SoccerBallIcon className="w-[18px] h-[18px]" />
            </button>
          </div>

          <div
            ref={leftStatCardRef}
            className="relative z-10 bg-white rounded-[18px] p-5 sm:p-6 shadow-[0_14px_34px_rgba(11,12,14,0.12)]"
          >
            <p
              ref={leftStatNumRef}
              data-testid="about-stat-left"
              className="font-display text-4xl font-semibold tracking-tight text-[#0B0C0E] tabular-nums"
            >
              {ABOUT_CONTENT.leftStatValue}
            </p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              {ABOUT_CONTENT.leftStatCaption}
            </p>
          </div>
        </div>

        {/* Column 2: Soft Light-Grey Stat + Athlete Avatar Stack & Quote */}
        <div
          ref={centerCardRef}
          className="lg:col-span-4 rounded-[24px] bg-[#F4F5F6] p-6 sm:p-7 flex flex-col justify-between min-h-[340px] lg:min-h-[360px]"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">
              {ABOUT_CONTENT.centerStatLabel}
            </p>
            <p
              ref={centerStatNumRef}
              data-testid="about-stat-center"
              className="mt-2 font-display text-4xl sm:text-[44px] font-semibold tracking-tight text-[#0B0C0E] tabular-nums leading-none"
            >
              {ABOUT_CONTENT.centerStatValue}
            </p>
          </div>

          <div className="mt-10">
            <div className="flex items-center -space-x-2.5 mb-4">
              {ABOUT_CONTENT.avatars.map((avatar) => (
                <img
                  key={avatar.name}
                  src={avatar.src}
                  alt={avatar.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover object-top ring-2 ring-[#F4F5F6] bg-slate-200"
                />
              ))}
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              &ldquo;{ABOUT_CONTENT.centerQuote}&rdquo;
            </p>
          </div>
        </div>

        {/* Column 3: Stacked Cadence-Orange Highlight Card + Dark Venue Bar */}
        <div
          ref={rightColRef}
          className="lg:col-span-4 flex flex-col gap-4 lg:gap-5 min-h-[340px] lg:min-h-[360px]"
        >
          <div className="flex-1 rounded-[24px] bg-[#FF5400] text-white p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-white/85">
                {ABOUT_CONTENT.limeStatLabel}
              </p>
              <p
                ref={rightStatNumRef}
                data-testid="about-stat-orange"
                className="mt-2 font-display text-4xl sm:text-[44px] font-semibold tracking-tight tabular-nums leading-none"
              >
                {ABOUT_CONTENT.limeStatValue}
              </p>
            </div>

            <p className="mt-6 text-xs sm:text-[13px] text-white/90 leading-relaxed max-w-[260px]">
              {ABOUT_CONTENT.limeStatCaption}
            </p>
          </div>

          <div className="rounded-[20px] bg-[#0B0C0E] text-white px-6 py-5 flex items-center justify-between gap-4">
            <p className="text-xs font-medium text-white/80">
              {ABOUT_CONTENT.darkBarLabel}
            </p>
            <p
              ref={darkBarNumRef}
              data-testid="about-stat-dark"
              className="font-display text-3xl sm:text-[34px] font-semibold tracking-tight tabular-nums leading-none"
            >
              {ABOUT_CONTENT.darkBarValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
