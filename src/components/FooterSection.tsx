import { useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { useSectionAppear } from '../utils/useSectionAppear';
import { navigateToSection, requestBooking } from '../utils/siteEvents';

interface FooterSectionProps {
  onNavigate?: (sectionId: string) => void;
  onOpenBooking?: (contextLabel: string) => void;
}

export function FooterSection({
  onNavigate,
  onOpenBooking,
}: FooterSectionProps) {
  const navigate = onNavigate ?? navigateToSection;
  const openBooking = onOpenBooking ?? requestBooking;
  const footerRef = useRef<HTMLElement | null>(null);
  const clayCourtImgRef = useRef<HTMLImageElement | null>(null);
  const miniCardLabelRef = useRef<HTMLParagraphElement | null>(null);
  const miniCardActionRef = useRef<HTMLDivElement | null>(null);
  const centerCopyRef = useRef<HTMLDivElement | null>(null);
  const rightActionsRef = useRef<HTMLDivElement | null>(null);
  const contactBarRef = useRef<HTMLDivElement | null>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);

  useSectionAppear({
    sectionRef: footerRef,
    imageRefs: [clayCourtImgRef],
    textRefs: [
      miniCardLabelRef,
      miniCardActionRef,
      centerCopyRef,
      rightActionsRef,
      contactBarRef,
      wordmarkWrapRef,
    ],
    start: 'top 85%',
  });

  return (
    <footer
      ref={footerRef}
      className="w-full min-h-[100vh] bg-white pt-24 sm:pt-28 lg:pt-32 pb-12 border-t border-black/6 overflow-hidden flex flex-col justify-between"
    >
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-16 flex-1 flex flex-col justify-between">
        <div>
          {/* Top Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-12">
            {/* Mini Visual Card */}
            <div className="lg:col-span-3">
              <div className="relative rounded-[20px] overflow-hidden h-[200px] p-5 flex flex-col justify-between text-white">
                <img
                  ref={clayCourtImgRef}
                  src={MEDIA_ASSETS.clayCourt}
                  alt="Clay court tennis balls"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30"
                />
                <p ref={miniCardLabelRef} className="relative z-10 text-[11px] font-semibold tracking-wider uppercase text-white/90">
                  New Experience
                </p>
                <div ref={miniCardActionRef} className="relative z-10 flex items-end justify-between gap-2">
                  <p className="font-display text-lg font-semibold leading-tight">
                    Explore More
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking('Explore Cadence Membership')}
                    aria-label="Explore Cadence Membership"
                    className="w-9 h-9 rounded-full bg-white text-[#0B0C0E] flex items-center justify-center hover:bg-[#FF5400] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Center Headline */}
            <div ref={centerCopyRef} className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#0B0C0E]">
                We’re doing everything for future wellness.
              </h2>
              <p className="mt-4 text-xs font-medium text-slate-500">
                Trainer &amp; Coach Access · Priority Events · Performance Badges
              </p>
            </div>

            {/* Right Links & Scroll-to-Top Emblem */}
            <div ref={rightActionsRef} className="lg:col-span-4 flex items-start justify-between gap-6">
              <div className="space-y-3 text-xs font-medium text-slate-600">
                <a
                  href="#program"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('program');
                  }}
                  className="block hover:text-[#0B0C0E] transition-colors"
                >
                  Program
                </a>
                <a
                  href="#features"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('features');
                  }}
                  className="block hover:text-[#0B0C0E] transition-colors"
                >
                  Product
                </a>
                <a
                  href="#events"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('events');
                  }}
                  className="block hover:text-[#0B0C0E] transition-colors"
                >
                  Events
                </a>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('about');
                  }}
                  className="block hover:text-[#0B0C0E] transition-colors"
                >
                  About
                </a>
              </div>

              <div className="space-y-3 text-xs font-medium text-slate-600">
                <button
                  type="button"
                  onClick={() => openBooking('Connect via X')}
                  className="flex items-center gap-1 hover:text-[#0B0C0E] transition-colors cursor-pointer"
                >
                  X (Twitter)
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openBooking('Connect via Instagram')}
                  className="flex items-center gap-1 hover:text-[#0B0C0E] transition-colors cursor-pointer"
                >
                  Instagram
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openBooking('Connect via LinkedIn')}
                  className="flex items-center gap-1 hover:text-[#0B0C0E] transition-colors cursor-pointer"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('top')}
                aria-label="Scroll back to top"
                className="w-14 h-14 rounded-full bg-[#FF5400] text-white flex items-center justify-center hover:bg-[#E04A00] hover:-translate-y-0.5 transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
              >
                <ArrowUp className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Studio Location & Contact */}
          <div ref={contactBarRef} className="flex flex-wrap items-center justify-between gap-4 py-6 border-b border-black/10 text-xs text-slate-600">
            <p className="font-medium text-slate-700">San Diego — California</p>
            <a
              href="mailto:hello@cadence.com"
              className="font-semibold text-[#0B0C0E] hover:text-[#FF5400] transition-colors"
            >
              hello@cadence.com
            </a>
          </div>
        </div>

        <div ref={wordmarkWrapRef}>
          {/* Giant Unclipped Wordmark */}
          <div className="pt-4 pb-6 overflow-x-clip select-none pointer-events-none">
            <p
              aria-hidden="true"
              className="font-display font-bold tracking-[-0.05em] leading-[1.0] text-[#060606] text-[20vw] sm:text-[18vw] lg:text-[240px] xl:text-[292px] text-center"
            >
              Cadence
            </p>
          </div>

          {/* Bottom Legal & Copyright */}
          <div className="mt-2 pt-6 border-t border-black/8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms &amp; Conditions</span>
            </div>
            <span className="tabular-nums">©2026 All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
