import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Bike,
  Dumbbell,
  Footprints,
} from 'lucide-react';
import {
  ACTIVITY_CHANNELS,
  FEATURE_PILLARS,
  MEDIA_ASSETS,
} from '../utils/grangerData';
import { buildSparklinePath, resolveActivityDisplay } from '../utils/grangerState';
import { useSectionAppear } from '../utils/useSectionAppear';
import { requestBooking } from '../utils/siteEvents';

interface FeaturesSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

const PILLAR_ICONS = [Footprints, Bike, Dumbbell];
const AUTO_PILLAR_DURATION = 4.2;

type ActivityChannelId = 'morning-run' | 'community-ride' | 'group-sports';

interface PendingSwitchState {
  pillarId: string;
  channelId: ActivityChannelId;
  preferChannelSummary: boolean;
  includeHeader: boolean;
}

export function FeaturesSection({ onOpenBooking }: FeaturesSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;
  const [activeChannelId, setActiveChannelId] = useState<ActivityChannelId>('morning-run');
  const [activePillarId, setActivePillarId] = useState<string>(FEATURE_PILLARS[0].id);
  const [isPillarPaused, setIsPillarPaused] = useState(false);
  const [preferChannelSummary, setPreferChannelSummary] = useState<boolean>(false);
  const [animState, setAnimState] = useState<{ epoch: number; includeHeader: boolean }>({
    epoch: 0,
    includeHeader: false,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const hoopImgRef = useRef<HTMLImageElement | null>(null);
  const racketImgRef = useRef<HTMLImageElement | null>(null);
  const rightHeaderRef = useRef<HTMLDivElement | null>(null);
  const rightCopyRef = useRef<HTMLDivElement | null>(null);
  const racketMetaRef = useRef<HTMLDivElement | null>(null);
  const racketContentRef = useRef<HTMLDivElement | null>(null);

  const activityCardRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const linePathRef = useRef<SVGPathElement | null>(null);
  const areaPathRef = useRef<SVGPathElement | null>(null);
  const activityTlRef = useRef<gsap.core.Timeline | null>(null);
  const pendingSwitchRef = useRef<PendingSwitchState | null>(null);
  const isTransitioningOutRef = useRef<boolean>(false);
  const isPillarHoveredRef = useRef(false);
  const isPillarFocusedRef = useRef(false);

  useSectionAppear({
    sectionRef,
    imageRefs: [hoopImgRef, racketImgRef],
    textRefs: [
      activityCardRef,
      rightHeaderRef,
      rightCopyRef,
      racketMetaRef,
      racketContentRef,
    ],
    start: 'top 82%',
  });

  const activeChannel =
    ACTIVITY_CHANNELS.find((c) => c.id === activeChannelId) ?? ACTIVITY_CHANNELS[0];
  const activePillarIndex = Math.max(
    0,
    FEATURE_PILLARS.findIndex((p) => p.id === activePillarId)
  );
  const activePillar = FEATURE_PILLARS[activePillarIndex] ?? FEATURE_PILLARS[0];
  const ActivePillarIcon = PILLAR_ICONS[activePillarIndex % PILLAR_ICONS.length];

  const activityDisplay = resolveActivityDisplay(
    activePillar,
    activeChannel,
    preferChannelSummary
  );

  const { linePath, areaPath, coords } = buildSparklinePath(
    activityDisplay.points,
    260,
    78
  );

  useEffect(() => {
    return () => {
      activityTlRef.current?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    if (animState.epoch === 0 || !activityCardRef.current) return;

    const textSelector = animState.includeHeader
      ? '[data-activity-anim="header"], [data-activity-anim="percent"], [data-activity-anim="metric"]'
      : '[data-activity-anim="percent"], [data-activity-anim="metric"]';

    const textTargets = activityCardRef.current.querySelectorAll<HTMLElement>(textSelector);
    const chartWrap = activityCardRef.current.querySelector<HTMLElement>(
      '[data-activity-anim="chart"]'
    );
    const dotEls = activityCardRef.current.querySelectorAll<SVGCircleElement>(
      '[data-activity-dot]'
    );
    const pillarEls =
      animState.includeHeader && rightPanelRef.current
        ? rightPanelRef.current.querySelectorAll<HTMLElement>('[data-pillar-anim]')
        : ([] as unknown as NodeListOf<HTMLElement>);

    const lineEl = linePathRef.current;
    const areaEl = areaPathRef.current;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set([...textTargets, ...(chartWrap ? [chartWrap] : []), ...pillarEls], {
        opacity: 1,
        clearProps: 'transform',
      });
      if (areaEl) gsap.set(areaEl, { opacity: 1 });
      if (dotEls.length) gsap.set(dotEls, { opacity: 1, scale: 1, clearProps: 'transform' });
      if (lineEl) {
        lineEl.style.strokeDasharray = '';
        lineEl.style.strokeDashoffset = '';
      }
      return;
    }

    activityTlRef.current?.kill();
    gsap.killTweensOf(
      [...textTargets, ...(chartWrap ? [chartWrap] : []), ...pillarEls, ...dotEls, lineEl, areaEl].filter(
        Boolean
      )
    );

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set([...textTargets, ...(chartWrap ? [chartWrap] : []), ...pillarEls], {
          clearProps: 'transform',
        });
        if (lineEl) {
          lineEl.style.strokeDasharray = '';
          lineEl.style.strokeDashoffset = '';
        }
        if (dotEls.length) {
          gsap.set(dotEls, { clearProps: 'transform' });
        }
      },
    });

    if (textTargets.length) {
      tl.fromTo(
        textTargets,
        { opacity: 0, y: 10, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          stagger: 0.035,
          ease: 'power3.out',
        },
        0
      );
    }

    if (pillarEls.length) {
      tl.fromTo(
        pillarEls,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          stagger: 0.04,
          ease: 'power3.out',
        },
        0
      );
    }

    if (chartWrap) {
      tl.fromTo(
        chartWrap,
        { opacity: 0, y: 8, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out' },
        0.04
      );
    }

    if (lineEl) {
      const length = lineEl.getTotalLength();
      lineEl.style.strokeDasharray = `${length}`;
      lineEl.style.strokeDashoffset = `${length}`;
      tl.to(
        lineEl,
        { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out' },
        0.05
      );
    }

    if (areaEl) {
      tl.fromTo(
        areaEl,
        { opacity: 0 },
        { opacity: 1, duration: 0.34, ease: 'power2.out' },
        0.1
      );
    }

    if (dotEls.length) {
      tl.fromTo(
        dotEls,
        { opacity: 0, scale: 0, transformOrigin: '50% 50%' },
        {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          stagger: 0.032,
          ease: 'back.out(1.7)',
        },
        0.08
      );
    }

    activityTlRef.current = tl;
  }, [animState]);

  const runTransition = (next: PendingSwitchState) => {
    pendingSwitchRef.current = next;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !activityCardRef.current) {
      pendingSwitchRef.current = null;
      isTransitioningOutRef.current = false;
      setActivePillarId(next.pillarId);
      setActiveChannelId(next.channelId);
      setPreferChannelSummary(next.preferChannelSummary);
      return;
    }

    if (isTransitioningOutRef.current) {
      return;
    }

    const cardSelector = next.includeHeader
      ? '[data-activity-anim]'
      : '[data-activity-anim="percent"], [data-activity-anim="metric"], [data-activity-anim="chart"]';

    const cardTargets = activityCardRef.current.querySelectorAll<HTMLElement>(cardSelector);
    const pillarTargets =
      next.includeHeader && rightPanelRef.current
        ? rightPanelRef.current.querySelectorAll<HTMLElement>('[data-pillar-anim]')
        : ([] as unknown as NodeListOf<HTMLElement>);

    const allTargets = [...cardTargets, ...pillarTargets];
    if (!allTargets.length) {
      pendingSwitchRef.current = null;
      setActivePillarId(next.pillarId);
      setActiveChannelId(next.channelId);
      setPreferChannelSummary(next.preferChannelSummary);
      return;
    }

    activityTlRef.current?.kill();
    gsap.killTweensOf(allTargets);
    isTransitioningOutRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioningOutRef.current = false;
        const committed = pendingSwitchRef.current ?? next;
        pendingSwitchRef.current = null;
        setActivePillarId(committed.pillarId);
        setActiveChannelId(committed.channelId);
        setPreferChannelSummary(committed.preferChannelSummary);
        setAnimState((prev) => ({
          epoch: prev.epoch + 1,
          includeHeader: committed.includeHeader,
        }));
      },
    });

    tl.to(allTargets, {
      opacity: 0,
      y: -8,
      scale: 0.97,
      duration: 0.16,
      stagger: 0.018,
      ease: 'power2.in',
    });

    activityTlRef.current = tl;
  };

  const handlePillarSelect = (pillarId: string) => {
    const currentEffectivePillar = pendingSwitchRef.current?.pillarId ?? activePillarId;
    if (pillarId === currentEffectivePillar) return;

    const targetPillar =
      FEATURE_PILLARS.find((p) => p.id === pillarId) ?? FEATURE_PILLARS[0];

    runTransition({
      pillarId,
      channelId: targetPillar.defaultChannel,
      preferChannelSummary: false,
      includeHeader: true,
    });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || isPillarPaused) return;

    const timeoutId = window.setTimeout(() => {
      const currentIndex = FEATURE_PILLARS.findIndex(
        (pillar) => pillar.id === activePillarId
      );
      const nextPillar =
        FEATURE_PILLARS[(currentIndex + 1) % FEATURE_PILLARS.length];

      if (nextPillar) {
        runTransition({
          pillarId: nextPillar.id,
          channelId: nextPillar.defaultChannel,
          preferChannelSummary: false,
          includeHeader: true,
        });
      }
    }, AUTO_PILLAR_DURATION * 1000);

    return () => window.clearTimeout(timeoutId);
  }, [activePillarId, isPillarPaused]);

  const handleChannelSelect = (nextChannelId: ActivityChannelId) => {
    const currentEffectiveChannel = pendingSwitchRef.current?.channelId ?? activeChannelId;
    if (nextChannelId === currentEffectiveChannel) return;

    const currentEffectivePillar = pendingSwitchRef.current?.pillarId ?? activePillarId;
    runTransition({
      pillarId: currentEffectivePillar,
      channelId: nextChannelId,
      preferChannelSummary: true,
      includeHeader: false,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="features"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left: Sunlit Basketball Hoop Card with Interactive Activity Tracker */}
        <div className="lg:col-span-6 relative rounded-[28px] lg:rounded-[32px] overflow-hidden min-h-[460px] flex items-center justify-center p-6 sm:p-8">
          <img
            ref={hoopImgRef}
            src={MEDIA_ASSETS.hoopSky}
            alt="Orange basketball hoop rim against bright blue sky"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/30"
          />

          {/* Floating Activity Telemetry Card */}
          <div
            ref={activityCardRef}
            className="relative z-10 w-full max-w-[360px] bg-white/95 backdrop-blur-md rounded-[24px] p-6 sm:p-7 shadow-lg border border-white/60 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div
                data-activity-anim="header"
                className="flex items-center gap-2 text-sm font-semibold text-[#0B0C0E] min-w-0"
              >
                <ActivePillarIcon className="w-4 h-4 text-[#FF5400] shrink-0" aria-hidden="true" />
                <span data-testid="activity-header-title" className="truncate">
                  {activePillar.title}
                </span>
              </div>
              <span
                data-activity-anim="percent"
                data-testid="activity-percent"
                className="inline-block px-2.5 py-1 rounded-full bg-[#FF5400] text-white text-xs font-semibold tabular-nums shrink-0"
              >
                {activityDisplay.percentLabel}
              </span>
            </div>

            <div data-activity-anim="metric" className="mb-1">
              <p
                data-testid="activity-calories"
                className="font-display text-4xl font-bold tracking-tight text-[#0B0C0E] tabular-nums"
              >
                {activityDisplay.totalCalories}{' '}
                <span className="text-base font-medium text-slate-500">Cal</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">{activityDisplay.summary}</p>
            </div>

            {/* Interactive SVG Sparkline */}
            <div data-activity-anim="chart" className="my-5">
              <svg
                viewBox="0 0 260 88"
                className="w-full h-24 overflow-visible"
                aria-label={`${activePillar.title} ${activeChannel.label} trend chart`}
              >
                <defs>
                  <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF5400" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#FF5400" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path ref={areaPathRef} d={areaPath} fill="url(#activityFill)" />
                <path
                  ref={linePathRef}
                  d={linePath}
                  fill="none"
                  stroke="#FF5400"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {coords.map((pt, idx) => (
                  <circle
                    key={idx}
                    data-activity-dot=""
                    cx={pt.x}
                    cy={pt.y}
                    r={idx === coords.length - 1 ? 4.5 : 3}
                    fill={idx === coords.length - 1 ? '#FF5400' : '#FFFFFF'}
                    stroke="#FF5400"
                    strokeWidth="2"
                  />
                ))}
              </svg>
            </div>

            {/* 3 Clickable Activity Channel Selectors */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-black/8">
              {ACTIVITY_CHANNELS.map((channel) => {
                const selected = channel.id === activeChannelId;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => handleChannelSelect(channel.id)}
                    aria-pressed={selected}
                    className={`rounded-xl px-2.5 py-2 text-left flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF5400] ${
                      selected
                        ? 'bg-[#0B0C0E] text-white'
                        : 'hover:bg-slate-100 text-[#0B0C0E]'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-medium leading-tight ${
                        selected ? 'text-white/75' : 'text-slate-500'
                      }`}
                    >
                      {channel.label}
                    </p>
                    <p className="font-display text-sm font-bold tabular-nums mt-1">
                      {channel.calories}{' '}
                      <span className="text-[10px] font-normal opacity-75">Cal</span>
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Featured Features Copy & Interactive Module Selector */}
        <div
          ref={rightPanelRef}
          className="lg:col-span-6 flex flex-col justify-between gap-8 py-2"
          onMouseEnter={() => {
            isPillarHoveredRef.current = true;
            setIsPillarPaused(true);
          }}
          onMouseLeave={() => {
            isPillarHoveredRef.current = false;
            setIsPillarPaused(isPillarFocusedRef.current);
          }}
          onFocusCapture={() => {
            isPillarFocusedRef.current = true;
            setIsPillarPaused(true);
          }}
          onBlurCapture={(event) => {
            if (
              event.relatedTarget instanceof Node &&
              event.currentTarget.contains(event.relatedTarget)
            ) {
              return;
            }
            isPillarFocusedRef.current = false;
            setIsPillarPaused(isPillarHoveredRef.current);
          }}
        >
          <div ref={rightHeaderRef}>
            <p className="text-xs font-semibold tracking-wide text-slate-600 mb-4">
              COMMUNITY ACTIVITIES
            </p>
            <h2 className="font-display text-4xl sm:text-[42px] font-semibold tracking-tight leading-[1.1] text-[#0B0C0E]">
              Move Together, Connect{' '}
              <span className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-black/10">
                <img
                  src={MEDIA_ASSETS.heroCourt}
                  alt="Basketball on court"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover will-change-transform"
                />
              </span>{' '}
              with People, and Repeat.
            </h2>

            {/* 3 Weekly Community Activity Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {FEATURE_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                const isSelected = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-label={pillar.title}
                    aria-pressed={isSelected}
                    onClick={() => handlePillarSelect(pillar.id)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
                      isSelected
                        ? 'bg-[#FF5400] text-white shadow-sm'
                        : 'bg-white text-[#0B0C0E] border border-black/8 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })}
              <span
                data-pillar-anim="title"
                className="ml-2 text-xs font-semibold text-slate-700 inline-block"
              >
                <span className="text-slate-400 tracking-wider mr-1.5">WEEKLY ·</span>
                {activePillar.title}
              </span>
            </div>
          </div>

          <div className="pt-7 border-t border-black/10 grid grid-cols-1 sm:grid-cols-12 gap-7 items-end">
            <div ref={rightCopyRef} className="sm:col-span-6 flex flex-col justify-between gap-7">
              <div>
                <p
                  data-pillar-anim="subtitle"
                  className="text-lg font-medium text-[#0B0C0E] leading-snug"
                >
                  {activePillar.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking('Activity Tracking Early Access')}
                  aria-label="Explore More activity tracking"
                  className="w-16 h-16 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] hover:scale-105 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
                >
                  <ArrowUpRight className="w-6 h-6" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold tracking-wide text-[#0B0C0E]">
                  Explore More
                </span>
              </div>
            </div>

            <div className="sm:col-span-6">
              <div className="relative rounded-[22px] overflow-hidden h-[220px] bg-slate-900 text-white p-5 flex flex-col justify-between">
                <img
                  ref={racketImgRef}
                  src={MEDIA_ASSETS.racketSky}
                  alt="Tennis racket strings against clear sky"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/80"
                />
                <div ref={racketMetaRef} className="relative z-10 flex items-center justify-between text-xs font-semibold text-white">
                  <span>Season 2026</span>
                  <span>Mood Boost</span>
                </div>
                <div ref={racketContentRef} className="relative z-10 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-white/85">Next Release</p>
                    <p className="font-display text-base font-semibold">
                      Coming Soon
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking('Season 2026 Waitlist')}
                    className="px-3.5 py-1.5 rounded-full bg-white text-[#0B0C0E] text-xs font-semibold hover:bg-[#FF5400] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
