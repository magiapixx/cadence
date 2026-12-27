import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { requestBooking } from '../utils/siteEvents';
import { useSlidingCarousel } from '../utils/useSlidingCarousel';
import { AutoPlayNextButton } from './AutoPlayNextButton';
import { ScrollReveal, useInView } from './MotionPrimitives';

interface FacilityItem {
  id: string;
  badge: string;
  title: string;
  category: string;
  highlightTag?: string;
  image: string;
  alt: string;
}

const FACILITIES: FacilityItem[] = [
  {
    id: 'glass-courts',
    badge: 'Padel Club',
    title: 'State-of-the-Art Courts and Glass for All Players',
    category: 'Indoor Arena',
    image: MEDIA_ASSETS.facilityGlassIndoor,
    alt: 'Sleek indoor panoramic glass padel courts with cobalt-blue turf and linear LED beams',
  },
  {
    id: 'coaching-bay',
    badge: 'Padel Club',
    title: 'Top-Tier Padel Facilities for Training',
    category: 'Coaching Lab',
    highlightTag: 'Training bay',
    image: MEDIA_ASSETS.gearOverhead,
    alt: 'Carbon padel rackets and fresh yellow balls resting on blue turf',
  },
  {
    id: 'floodlit-courts',
    badge: 'Padel Club',
    title: 'Versatile Floodlit Courts Designed for Performance',
    category: 'Americano Arena',
    image: MEDIA_ASSETS.facilityFloodlitNight,
    alt: 'Doubles pairs rallying on a twilight floodlit coastal padel court',
  },
  {
    id: 'coastal-terrace',
    badge: 'Padel Club',
    title: 'Coastal Panoramic Courts & Open-Air Lounge',
    category: 'Harbor Terrace',
    image: MEDIA_ASSETS.facilityCoastalLounge,
    alt: 'Open-air stone terrace recovery lounge overlooking coastal blue glass padel courts',
  },
  {
    id: 'show-arena',
    badge: 'Padel Club',
    title: 'Climate-Controlled Championship Show Courts',
    category: 'Center Panoramic',
    image: MEDIA_ASSETS.facilityShowArena,
    alt: 'Championship center-court indoor padel stadium with tiered spectator mezzanine',
  },
  {
    id: 'academy-wing',
    badge: 'Padel Club',
    title: 'Dedicated Pro Clinic & Match Video Studio',
    category: 'Academy Wing',
    image: MEDIA_ASSETS.facilityVideoLab,
    alt: 'Padel coach reviewing match tactics on a tablet beside a player on court',
  },
];

const PAGE_SIZE = 4;

export function FeaturesSection() {
  const [query, setQuery] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const { ref: sectionInViewRef, inView: cardsInView } = useInView();

  const filteredFacilities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FACILITIES;
    return FACILITIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
    );
  }, [query]);

  const canSlide = filteredFacilities.length > PAGE_SIZE;

  const {
    index: trackIndex,
    animate: trackAnimate,
    cycleKey,
    next: handleNext,
    prev: handlePrev,
    handleTransitionEnd,
  } = useSlidingCarousel({
    itemCount: filteredFacilities.length,
    resetKey: query.trim().toLowerCase(),
    enabled: canSlide,
  });

  const displayItems = useMemo(
    () => (canSlide ? [...filteredFacilities, ...filteredFacilities] : filteredFacilities),
    [canSlide, filteredFacilities]
  );

  const handleViewAll = () => {
    setQuery('');
  };

  return (
    <section
      id="sessions"
      className="w-full bg-white text-[#0A0A0A] pt-6 pb-20 sm:pb-24 lg:pb-28 overflow-x-clip"
    >
      <div className="site-container" ref={sectionInViewRef}>
        <div
          data-revealed={cardsInView ? 'true' : 'false'}
          className="scroll-reveal rounded-[28px] bg-[#F7F8F6] p-6 sm:p-8 lg:p-10"
        >
          {/* Header Row: Pill + Title on left, Search Input + View All Pill on right */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
            <ScrollReveal delayMs={80} className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white text-xs font-medium text-[#0A0A0A]">
                Facilities
              </span>
              <h2 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium tracking-[-0.025em] text-[#0A0A0A]">
                Explore Our Facilities
              </h2>
            </ScrollReveal>

            <ScrollReveal delayMs={160} className="flex flex-wrap items-center gap-3">
              <label className="relative flex items-center bg-white rounded-full ps-4 pe-1.5 py-1.5 w-full sm:w-[250px] focus-within:bg-white transition-colors">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                  }}
                  placeholder="Search here..."
                  aria-label="Search facilities"
                  className="w-full bg-transparent text-xs sm:text-[13px] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none pe-2"
                />
                <span
                  className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Search className="w-3.5 h-3.5" />
                </span>
              </label>

              <button
                type="button"
                onClick={handleViewAll}
                className="press-feedback group inline-flex items-center gap-2.5 bg-[#0A0A0A] hover:bg-[#1D1D1D] text-white ps-5 pe-1.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer"
              >
                <span>View All</span>
                <span
                  className="w-7 h-7 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </ScrollReveal>
          </div>

          {/* 4-Column Portrait Facility Cards Sliding Track */}
          {displayItems.length > 0 ? (
            <div
              className="overflow-hidden -mx-2.5"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: canSlide
                    ? `translate3d(calc(-1 * ${trackIndex} * var(--step)), 0, 0)`
                    : 'translate3d(0, 0, 0)',
                }}
                className={`flex [--step:100%] sm:[--step:50%] lg:[--step:25%] will-change-transform ${
                  trackAnimate
                    ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    : ''
                }`}
              >
                {displayItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    data-revealed={cardsInView ? 'true' : 'false'}
                    style={{ transitionDelay: `${160 + Math.min(idx, 3) * 100}ms` }}
                    className="scroll-reveal-clip w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5"
                  >
                    <article className="group relative aspect-[3/4] rounded-[22px] overflow-hidden bg-neutral-900">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={720}
                        height={964}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25"
                        aria-hidden="true"
                      />

                      {/* Top-Right Frosted Pill */}
                      <span className="absolute top-4 right-4 inline-flex items-center px-3.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-[11px] font-medium text-white">
                        {item.badge}
                      </span>

                      {/* Bottom Content Area */}
                      <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3">
                        {item.highlightTag && (
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/25 backdrop-blur-md text-[11px] font-medium text-white">
                              {item.highlightTag}
                            </span>
                          </div>
                        )}

                        <div className="flex items-end justify-between gap-3">
                          <h3 className="text-[15px] font-medium leading-snug text-white max-w-[78%]">
                            {item.title}
                          </h3>

                          <button
                            type="button"
                            onClick={() => requestBooking(item.title, item.category)}
                            aria-label={`Book ${item.category}`}
                            className="press-feedback w-9 h-9 rounded-full bg-[#0A0A0A] hover:bg-[#C7F711] text-white hover:text-[#0A0A0A] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-neutral-600">
                No facilities matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={handleViewAll}
                className="press-feedback text-xs font-medium text-[#0A0A0A] underline underline-offset-4 cursor-pointer"
              >
                Show all facilities
              </button>
            </div>
          )}

          {/* Bottom Bar: Prev/Next Arrows on left, Supporting Note on right */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-8">
            <ScrollReveal delayMs={240} className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canSlide}
                aria-label="Previous facilities"
                className="press-feedback w-11 h-11 rounded-full hover:bg-neutral-200 disabled:opacity-40 bg-white text-[#0A0A0A] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <AutoPlayNextButton
                onClick={handleNext}
                onAutoAdvance={handleNext}
                cycleKey={cycleKey}
                paused={isPaused}
                disabled={!canSlide}
                ariaLabel="Next facilities"
                arrowColorClass="text-white"
              />
            </ScrollReveal>

            <ScrollReveal delayMs={320}>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#0A0A0A]/75 sm:text-right max-w-md">
                Reserve a court for individual practice, team sessions, or
                personalized coaching to elevate your performance.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
