import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Plus } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { cycleIndex } from '../utils/grangerState';
import { requestBooking } from '../utils/siteEvents';

type CategoryKey = 'competition' | 'training' | 'friendly';

interface CategorySlide {
  id: string;
  headline: string;
  body: string;
  ctaLabel: string;
  image: string;
  alt: string;
}

const CATEGORIES: Array<{ key: CategoryKey; label: string }> = [
  { key: 'competition', label: 'Competition' },
  { key: 'training', label: 'Training' },
  { key: 'friendly', label: 'Friendly match' },
];

const CATEGORY_SLIDES: Record<CategoryKey, CategorySlide[]> = {
  competition: [
    {
      id: 'comp-1',
      headline: 'Compete on panoramic show courts under evening lights',
      body: 'Weekly seeded doubles ladders and seasonal bracket tournaments across twelve tournament-grade blue courts.',
      ctaLabel: 'Join Bracket',
      image: MEDIA_ASSETS.sessionAmericano,
      alt: 'Players competing in a floodlit padel tournament match',
    },
    {
      id: 'comp-2',
      headline: 'Step into balanced divisions from Div A to Div C',
      body: 'Eight-week fixed-partner leagues featuring live ratings, standings, and center-court playoff finals.',
      ctaLabel: 'Enter League',
      image: MEDIA_ASSETS.courtPanoramic,
      alt: 'Indoor panoramic glass padel arena ready for league play',
    },
  ],
  training: [
    {
      id: 'train-1',
      headline: 'We provide premium courts for both individual and group training',
      body: 'Our panoramic glass facilities support focused wall-defense drills, overhead control, and coached clinics for every level.',
      ctaLabel: 'Book a Court',
      image: MEDIA_ASSETS.portraitCoach,
      alt: 'Padel coach holding a carbon racket on a blue glass court',
    },
    {
      id: 'train-2',
      headline: 'Dial in your bandeja, vibora, and lob placement',
      body: 'Private and semi-private coaching bays equipped with fresh pressureless balls and video replay review.',
      ctaLabel: 'Book Clinic',
      image: MEDIA_ASSETS.gearOverhead,
      alt: 'Carbon padel rackets and fresh yellow balls resting on blue turf',
    },
    {
      id: 'train-3',
      headline: 'Build consistency with structured morning drilling squads',
      body: 'Small-group tactical blocks designed around footwork transitions, net positioning, and smart doubles rotation.',
      ctaLabel: 'Reserve Spot',
      image: MEDIA_ASSETS.heroPadelCobalt,
      alt: 'Padel player preparing an attacking volley near the net',
    },
  ],
  friendly: [
    {
      id: 'friend-1',
      headline: 'Drop in solo and meet matched doubles partners fast',
      body: 'Social Morning Open Play and Friday Americano nights pair you with welcoming players at a balanced pace.',
      ctaLabel: 'Join Open Play',
      image: MEDIA_ASSETS.courtOutdoor,
      alt: 'Outdoor sunlit blue glass padel courts with lounge terrace',
    },
    {
      id: 'friend-2',
      headline: 'Play crisp 90-minute sets and unwind on the terrace',
      body: 'Loaner carbon rackets and fresh ball tubes are ready onsite—just bring your pair and enjoy the rally.',
      ctaLabel: 'Book a Court',
      image: MEDIA_ASSETS.gearOverhead,
      alt: 'Fresh padel rackets and balls prepared for a friendly doubles session',
    },
  ],
};

const SIDE_PREVIEW_IMAGES = [
  {
    src: MEDIA_ASSETS.courtOutdoor,
    alt: 'Coastal outdoor panoramic blue glass padel courts at golden hour',
  },
  {
    src: MEDIA_ASSETS.sessionAmericano,
    alt: 'Players competing in a twilight floodlit padel doubles rally',
  },
  {
    src: MEDIA_ASSETS.courtPanoramic,
    alt: 'Indoor climate-controlled panoramic glass padel arena',
  },
];

export function ProgramSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('training');
  const [slideIndex, setSlideIndex] = useState(0);
  const [previewIdx, setPreviewIdx] = useState(0);

  const slides = CATEGORY_SLIDES[activeCategory];
  const currentSlide = slides[slideIndex] ?? slides[0];
  const sidePreview = SIDE_PREVIEW_IMAGES[previewIdx];

  const handleCategoryChange = (key: CategoryKey) => {
    setActiveCategory(key);
    setSlideIndex(0);
  };

  const handleSlideStep = (delta: number) => {
    setSlideIndex((prev) => cycleIndex(prev, delta, slides.length));
  };

  const handlePreviewCycle = () => {
    setPreviewIdx((prev) => cycleIndex(prev, 1, SIDE_PREVIEW_IMAGES.length));
  };

  return (
    <section
      id="courts"
      className="w-full bg-white text-[#0A0A0A] py-12 sm:py-16 lg:py-24 overflow-x-clip"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Racket Emblem + Category Pills + Sage Feature Card */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              {/* Minimal solid black padel racket mark */}
              <div
                className="w-11 h-11 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="10.5" cy="9.5" r="5.5" />
                  <circle cx="9.2" cy="8.2" r="0.7" fill="currentColor" stroke="none" />
                  <circle cx="11.8" cy="8.2" r="0.7" fill="currentColor" stroke="none" />
                  <circle cx="10.5" cy="10.6" r="0.7" fill="currentColor" stroke="none" />
                  <path d="M14.3 13.3 19 18" />
                </svg>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Court programs"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat.key)}
                      className={`press-feedback px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-[#F5F6F2] text-[#0A0A0A] hover:bg-neutral-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sage-Green Highlight Card */}
            <div className="rounded-[26px] bg-[#668A73] text-white p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch flex-1">
              <div className="sm:col-span-5 rounded-[18px] overflow-hidden bg-black/15 aspect-[4/5] sm:aspect-auto sm:min-h-[300px]">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  className="animate-crossfade w-full h-full object-cover object-center"
                />
              </div>

              <div className="sm:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div key={`copy-${currentSlide.id}`} className="animate-crossfade space-y-3">
                  <h3 className="font-display text-[1.45rem] sm:text-[1.6rem] font-medium leading-[1.18] tracking-[-0.025em] text-white">
                    {currentSlide.headline}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/85">
                    {currentSlide.body}
                  </p>
                </div>

                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() =>
                      requestBooking(currentSlide.ctaLabel, 'Cadence Padel Club · Courts')
                    }
                    className="press-feedback group inline-flex items-center gap-3 bg-[#0A0A0A] hover:bg-[#1B1B1B] text-white ps-5 pe-1.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <span
                      className="w-7 h-7 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-white/85 tabular-nums">
                      {slideIndex + 1}/{slides.length}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSlideStep(-1)}
                        aria-label="Previous program slide"
                        className="press-feedback w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSlideStep(1)}
                        aria-label="Next program slide"
                        className="press-feedback w-8 h-8 rounded-full bg-[#0A0A0A] hover:bg-[#1B1B1B] text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Monumental Heading + Portrait Card with Overlapping '+' + Starburst Note */}
          <div className="lg:col-span-6 lg:pl-6 flex flex-col justify-between gap-10">
            <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] max-w-xl">
              Discover Excellence in Courts, Rallies, and Beyond
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-8">
              <div className="relative w-full sm:w-[230px] shrink-0 pl-5 sm:pl-0">
                <div className="aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-neutral-200">
                  <img
                    key={`preview-${previewIdx}`}
                    src={sidePreview.src}
                    alt={sidePreview.alt}
                    className="animate-crossfade w-full h-full object-cover object-center"
                  />
                </div>

                <button
                  type="button"
                  onClick={handlePreviewCycle}
                  aria-label="Cycle court photo preview"
                  className="press-feedback absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0A0A0A] hover:bg-[#C7F711] text-white hover:text-[#0A0A0A] shadow-lg flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 space-y-3 pb-2 max-w-xs">
                <Asterisk className="w-6 h-6 text-[#0A0A0A]" strokeWidth={1.75} aria-hidden="true" />
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#0A0A0A]/80">
                  Our top-tier panoramic glass courts feature pro blue mondoturf
                  and zero-glare LED beams, perfect for both casual players and
                  competitive doubles athletes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
