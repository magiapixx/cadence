import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CAPTAINS, MEDIA_ASSETS, TESTIMONIALS } from '../utils/grangerData';
import { useSlidingCarousel } from '../utils/useSlidingCarousel';
import { AutoPlayNextButton } from './AutoPlayNextButton';
import { HeadingCapsule } from './HeadingCapsule';
import { ScrollReveal, useInView } from './MotionPrimitives';

export function TestimonialsSection() {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [isCoachesPaused, setIsCoachesPaused] = useState(false);
  const { ref: coachesInViewRef, inView: coachesInView } = useInView();

  const activeTestimonial = TESTIMONIALS[activeQuoteIndex];
  const canSlideCoaches = CAPTAINS.length > 4;

  const {
    index: coachTrackIndex,
    animate: coachTrackAnimate,
    cycleKey: coachCycleKey,
    next: handleCoachNext,
    prev: handleCoachPrev,
    handleTransitionEnd: handleCoachTransitionEnd,
  } = useSlidingCarousel({
    itemCount: CAPTAINS.length,
    enabled: canSlideCoaches,
  });

  const coachTrackItems = useMemo(
    () => (canSlideCoaches ? [...CAPTAINS, ...CAPTAINS] : CAPTAINS),
    [canSlideCoaches]
  );

  return (
    <div className="w-full bg-white text-[#0A0A0A] overflow-x-clip">
      {/* Member Stories */}
      <section id="testimonials" className="site-container py-28 sm:py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <ScrollReveal delayMs={0} className="lg:col-span-3 pt-2">
            <p className="text-xs font-medium text-neutral-500">
              05. Player Stories
            </p>
          </ScrollReveal>

          <div className="lg:col-span-9 space-y-12 sm:space-y-16">
            <ScrollReveal delayMs={100}>
              <blockquote
                key={activeTestimonial.id}
                className="animate-crossfade font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium leading-[1.3] tracking-[-0.025em] text-[#0A0A0A] max-w-4xl"
              >
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === activeQuoteIndex;
                return (
                  <ScrollReveal key={item.id} delayMs={180 + idx * 90}>
                    <button
                      type="button"
                      onClick={() => setActiveQuoteIndex(idx)}
                      aria-pressed={isSelected}
                      className={`press-feedback w-full rounded-2xl p-4 sm:p-5 flex items-center gap-4 text-start cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#F5F6F2] text-[#0A0A0A]'
                          : 'bg-transparent hover:bg-[#F5F6F2]/60 text-neutral-500'
                      }`}
                    >
                      <img
                        src={item.avatar}
                        alt={item.author}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`w-10 h-10 rounded-full object-cover object-top shrink-0 transition-opacity ${
                          isSelected ? 'opacity-100 ring-2 ring-[#C7F711]' : 'opacity-65'
                        }`}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-[#0A0A0A] truncate">
                          {item.author}
                        </span>
                        <span className="block text-xs text-neutral-500 truncate">
                          {item.role}
                        </span>
                      </span>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Coaches showcase */}
      <section id="coaches" className="site-container pt-12 lg:pt-16 pb-28 sm:pb-32 lg:pb-40">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <ScrollReveal delayMs={0}>
              <p className="text-xs font-medium text-neutral-500">
                06. Our Coaches
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={90}>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A]">
                Train with the{' '}
                <HeadingCapsule
                  src={MEDIA_ASSETS.capsuleCoachesRally}
                  imageClassName="object-center"
                />{' '}
                pros.
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={180} className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCoachPrev}
              disabled={!canSlideCoaches}
              aria-label="Previous coaches"
              className="press-feedback w-11 h-11 rounded-full bg-[#F5F6F2] hover:bg-neutral-200 disabled:opacity-40 text-[#0A0A0A] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <AutoPlayNextButton
              onClick={handleCoachNext}
              onAutoAdvance={handleCoachNext}
              cycleKey={coachCycleKey}
              paused={isCoachesPaused}
              disabled={!canSlideCoaches}
              ariaLabel="Next coaches"
              arrowColorClass="text-[#C7F711]"
            />
          </ScrollReveal>
        </div>

        <div
          ref={coachesInViewRef}
          className="mt-12 sm:mt-16 overflow-hidden -mx-3 lg:-mx-4"
          onMouseEnter={() => setIsCoachesPaused(true)}
          onMouseLeave={() => setIsCoachesPaused(false)}
        >
          <div
            onTransitionEnd={handleCoachTransitionEnd}
            style={{
              transform: canSlideCoaches
                ? `translate3d(calc(-1 * ${coachTrackIndex} * var(--step)), 0, 0)`
                : 'translate3d(0, 0, 0)',
            }}
            className={`flex [--step:100%] sm:[--step:50%] lg:[--step:25%] will-change-transform ${
              coachTrackAnimate
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : ''
            }`}
          >
            {coachTrackItems.map((coach, idx) => (
              <div
                key={`${coach.id}-${idx}`}
                data-revealed={coachesInView ? 'true' : 'false'}
                style={{ transitionDelay: `${120 + Math.min(idx, 3) * 100}ms` }}
                className="scroll-reveal-clip w-full sm:w-1/2 lg:w-1/4 shrink-0 px-3 lg:px-4"
              >
                <article className="group">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100">
                    <img
                      src={coach.image}
                      alt={`${coach.name}, ${coach.role}`}
                      width={640}
                      height={857}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-[center_14%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-4 space-y-0.5">
                    <h3 className="font-display text-base font-medium tracking-tight text-[#0A0A0A]">
                      {coach.name}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {coach.role}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
