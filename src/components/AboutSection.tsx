import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { navigateToSection, requestBooking } from '../utils/siteEvents';
import { ScrollReveal } from './MotionPrimitives';

const RIGHT_SHOWCASE_CARD = {
  id: 'panoramic',
  badge: 'Padel Club',
  label: 'Panoramic court',
  description:
    'Explore the ideal space to play, train, and reach new heights. Where passion meets performance across twelve blue glass courts built for every rally.',
  image: MEDIA_ASSETS.courtPanoramic,
  alt: 'Indoor frameless panoramic glass padel courts under crisp LED lighting',
} as const;

export function AboutSection() {
  const currentSlide = RIGHT_SHOWCASE_CARD;

  return (
    <section
      id="about"
      className="w-full bg-white text-[#0A0A0A] pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 overflow-x-clip"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch">
          {/* Left Column: Badge + Welcome Heading + Black Pill CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pr-4 py-1">
            <div className="space-y-5">
              <ScrollReveal delayMs={0}>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F5F6F2] text-xs font-medium text-[#0A0A0A]">
                  Padel Club
                </span>
              </ScrollReveal>

              <ScrollReveal delayMs={100}>
                <h2 className="font-display text-[clamp(1.65rem,2.45vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] max-w-sm">
                  Welcome to Cadence Club, where we inspire players and rally lovers
                  to reach new heights.
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delayMs={220}>
              <button
                type="button"
                onClick={() =>
                  requestBooking('Get in touch', 'Cadence Padel Club · San Diego Harbor')
                }
                className="press-feedback group inline-flex items-center gap-3 bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white ps-5 pe-1.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
              >
                <span>Get in touch</span>
                <span
                  className="w-8 h-8 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </ScrollReveal>
          </div>

          {/* Center Column: Tall Featured Action Card */}
          <ScrollReveal variant="clip" delayMs={160} className="lg:col-span-4">
            <div className="group relative h-[380px] sm:h-[420px] lg:h-[430px] w-full rounded-[24px] overflow-hidden bg-neutral-900">
              <img
                src={MEDIA_ASSETS.aboutCenterAction}
                alt="Padel player hitting a crisp backhand volley inside a cobalt-blue panoramic glass court"
                width={840}
                height={1125}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
                aria-hidden="true"
              />

              <span className="absolute top-4 left-4 inline-flex items-center px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-md text-xs font-medium text-white">
                Padel Club
              </span>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                <p className="text-[15px] sm:text-base font-medium leading-snug text-white max-w-[76%]">
                  Versatile courts for a wide range of rallies
                </p>

                <button
                  type="button"
                  onClick={() => navigateToSection('sessions')}
                  aria-label="Explore courts"
                  className="press-feedback w-10 h-10 rounded-full bg-[#0A0A0A] hover:bg-[#C7F711] text-white hover:text-[#0A0A0A] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Landscape Preview Card + Caption */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <ScrollReveal variant="clip" delayMs={280}>
              <div className="group relative h-[260px] sm:h-[290px] lg:h-[310px] w-full rounded-[24px] overflow-hidden bg-neutral-200">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  width={840}
                  height={627}
                  loading="lazy"
                  decoding="async"
                  className="animate-crossfade w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20"
                  aria-hidden="true"
                />

                <span className="absolute top-4 left-4 inline-flex items-center px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-md text-xs font-medium text-white">
                  {currentSlide.badge}
                </span>

                <p
                  key={`label-${currentSlide.id}`}
                  className="animate-crossfade absolute left-4 bottom-4 text-sm sm:text-[15px] font-medium text-white"
                >
                  {currentSlide.label}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={380} className="flex items-end justify-between gap-4 pt-1">
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#0A0A0A]/80 w-full text-justify">
                {currentSlide.description}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
