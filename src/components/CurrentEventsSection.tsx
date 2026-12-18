import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import {
  CURRENT_EVENTS,
  MEDIA_ASSETS,
} from '../utils/grangerData';
import { requestBooking } from '../utils/siteEvents';
import type { CurrentEventItem } from '../utils/grangerData';

interface CurrentEventsSectionProps {
  onSelectEvent?: (event: CurrentEventItem) => void;
}

export function CurrentEventsSection({
  onSelectEvent,
}: CurrentEventsSectionProps) {
  const selectEvent = (event: CurrentEventItem) => {
    if (onSelectEvent) {
      onSelectEvent(event);
      return;
    }

    requestBooking(
      event.title,
      `${event.date} · ${event.location} · ${event.spotsLeft} spots remaining`
    );
  };
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const popupImageRef = useRef<HTMLImageElement | null>(null);

  const quickXRef = useRef<((value: number) => gsap.core.Tween) | null>(null);
  const quickYRef = useRef<((value: number) => gsap.core.Tween) | null>(null);
  const quickRotateRef = useRef<((value: number) => gsap.core.Tween) | null>(null);
  const lastClientXRef = useRef<number | null>(null);

  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);
  const [activeEvent, setActiveEvent] = useState<CurrentEventItem>(CURRENT_EVENTS[1]);

  useEffect(() => {
    const popupEl = popupRef.current;
    if (!popupEl) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gsap.set(popupEl, {
      opacity: 0,
      scale: 0.78,
      rotation: 6,
      xPercent: -50,
      yPercent: -50,
    });

    if (prefersReducedMotion) {
      return;
    }

    quickXRef.current = gsap.quickTo(popupEl, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });
    quickYRef.current = gsap.quickTo(popupEl, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });
    quickRotateRef.current = gsap.quickTo(popupEl, 'rotation', {
      duration: 0.4,
      ease: 'power2.out',
    });

    return () => {
      gsap.killTweensOf(popupEl);
    };
  }, []);

  const showPopup = (event: CurrentEventItem, clientX?: number, clientY?: number) => {
    const isChangingEvent = activeEvent.id !== event.id;
    setHoveredEventId(event.id);
    setActiveEvent(event);

    const popupEl = popupRef.current;
    const containerEl = listContainerRef.current;
    if (!popupEl || !containerEl) {
      return;
    }

    const rect = containerEl.getBoundingClientRect();
    if (typeof clientX === 'number' && typeof clientY === 'number') {
      const clampedX = Math.max(
        rect.width * 0.72,
        Math.min(rect.width * 0.81, clientX - rect.left + rect.width * 0.22)
      );
      const clampedY = Math.max(
        95,
        Math.min(rect.height - 95, clientY - rect.top)
      );
      quickXRef.current?.(clampedX);
      quickYRef.current?.(clampedY);
    } else {
      const rowEl = containerEl.querySelector<HTMLElement>(
        `[data-event-id="${event.id}"]`
      );
      if (rowEl) {
        const rowRect = rowEl.getBoundingClientRect();
        quickXRef.current?.(rect.width * 0.75);
        quickYRef.current?.(rowRect.top - rect.top + rowRect.height / 2);
      }
    }

    gsap.to(popupEl, {
      opacity: 1,
      scale: 1,
      duration: 0.36,
      ease: 'back.out(1.5)',
      overwrite: 'auto',
    });

    if (isChangingEvent && popupImageRef.current) {
      gsap.fromTo(
        popupImageRef.current,
        { scale: 1.09, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 0.32, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  };

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const containerEl = listContainerRef.current;
    if (!containerEl || !hoveredEventId) {
      return;
    }

    const rect = containerEl.getBoundingClientRect();
    const rawX = e.clientX - rect.left + rect.width * 0.22;
    const rawY = e.clientY - rect.top;

    const clampedX = Math.max(rect.width * 0.72, Math.min(rect.width * 0.81, rawX));
    const clampedY = Math.max(95, Math.min(rect.height - 95, rawY));

    const prevX = lastClientXRef.current ?? e.clientX;
    const velocityX = Math.max(-10, Math.min(10, (e.clientX - prevX) * 0.3));
    lastClientXRef.current = e.clientX;

    quickXRef.current?.(clampedX);
    quickYRef.current?.(clampedY);
    quickRotateRef.current?.(6 + velocityX);
  };

  const hidePopup = () => {
    setHoveredEventId(null);
    lastClientXRef.current = null;
    if (!popupRef.current) {
      return;
    }
    gsap.to(popupRef.current, {
      opacity: 0,
      scale: 0.78,
      rotation: -2,
      duration: 0.24,
      ease: 'power2.in',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="events"
      className="bg-[#060606] text-white rounded-[28px] lg:rounded-[36px] p-8 sm:p-14 lg:p-20 xl:p-24 overflow-visible"
    >
      {/* Top Header Row matching Active Communities copywriting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 lg:mb-24">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">
            Active Communities
          </p>
        </div>

        <h2 className="lg:col-span-8 font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.15] text-white">
          Active sport{' '}
          <span className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-white/20">
            <img
              src={MEDIA_ASSETS.heroCourt}
              alt="Basketball on court"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </span>{' '}
          communities united by{' '}
          <span className="inline-flex align-middle mx-1 w-10 h-9 rounded-full overflow-hidden border border-white/20">
            <img
              src={MEDIA_ASSETS.greenCourt}
              alt="Emerald tennis court"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </span>{' '}
          annual, triennial, and quinquennial championships.
        </h2>
      </div>

      {/* Interactive Active Communities List with Floating GSAP Pop-up Image */}
      <div
        ref={listContainerRef}
        onMouseMove={handleContainerMouseMove}
        onMouseLeave={hidePopup}
        className="relative"
        data-testid="current-events-list"
      >
        {/* Floating GSAP Pop-Up Preview Card (Desktop) */}
        <div
          ref={popupRef}
          aria-hidden="true"
          data-testid="event-hover-popup"
          className="hidden lg:block pointer-events-none absolute top-0 left-0 z-30 w-[260px] xl:w-[280px] h-[260px] xl:h-[280px] rounded-[24px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-white/15 bg-neutral-900 will-change-transform"
        >
          <img
            ref={popupImageRef}
            src={activeEvent.image}
            alt={activeEvent.imageAlt}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-xs text-white/95">
            <span className="font-medium truncate">{activeEvent.location}</span>
            <span className="tabular-nums font-semibold shrink-0 ml-2">
              {activeEvent.spotsLeft} spots
            </span>
          </div>
        </div>

        {/* 4 Community Rows */}
        <ul className="divide-y divide-white/12 border-t border-b border-white/12">
          {CURRENT_EVENTS.map((event) => {
            const isHovered = hoveredEventId === event.id;
            return (
              <li key={event.id} className="py-2">
                <button
                  type="button"
                  data-event-id={event.id}
                  onMouseEnter={(e) => showPopup(event, e.clientX, e.clientY)}
                  onFocus={() => showPopup(event)}
                  onBlur={hidePopup}
                  onClick={() => selectEvent(event)}
                  className={`group relative w-full text-left px-6 sm:px-8 py-6 sm:py-7 rounded-2xl flex items-center justify-between gap-6 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
                    isHovered ? 'bg-[#FF5400] text-white' : 'bg-transparent text-white/90 hover:bg-[#FF5400]'
                  }`}
                >
                  <div className="relative z-10 min-w-0 lg:max-w-[56%]">
                    <span className="block font-display text-xl sm:text-2xl font-medium tracking-tight">
                      {event.title}
                    </span>
                    <span
                      className={`block text-xs mt-1 transition-colors duration-200 ${
                        isHovered
                          ? 'text-white/90'
                          : 'text-white/55 group-hover:text-white/90'
                      }`}
                    >
                      {event.subtitle}
                    </span>

                    {/* Sub-metadata revealed smoothly on hover/focus */}
                    <div
                      className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs transition-all duration-200 ${
                        isHovered
                          ? 'opacity-100 translate-y-0 text-white/95'
                          : 'opacity-0 -translate-y-1 h-0 overflow-hidden text-white/75'
                      }`}
                    >
                      <span>{event.tags[0]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.tags[1]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.tags[2]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{event.date}</span>
                    </div>
                  </div>

                  {/* Right Arrow Affordance */}
                  <span
                    className={`relative z-10 w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isHovered
                        ? 'bg-white text-[#FF5400] scale-105'
                        : 'bg-transparent text-white/80 group-hover:bg-white group-hover:text-[#FF5400]'
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
