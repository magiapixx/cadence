import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { navigateToSection, requestBooking } from '../utils/siteEvents';
import { HeadingCapsule } from './HeadingCapsule';
import { ScrollReveal } from './MotionPrimitives';

const FOOTER_NAV = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Courts', id: 'sessions' },
  { label: 'Membership', id: 'membership' },
  { label: 'FAQ', id: 'faq' },
] as const;

export function FooterSection() {
  const wordmarkTextRef = useRef<SVGTextElement | null>(null);
  const [viewBox, setViewBox] = useState('0 12 455 82');

  useEffect(() => {
    let active = true;

    const fitWordmark = () => {
      const textEl = wordmarkTextRef.current;
      if (!active || !textEl) return;
      const box = textEl.getBBox();
      if (box.width > 0 && box.height > 0) {
        const topY = box.y + box.height * 0.14;
        const bottomY = 100.2;
        setViewBox(
          `${box.x.toFixed(2)} ${topY.toFixed(2)} ${box.width.toFixed(2)} ${(bottomY - topY).toFixed(2)}`
        );
      }
    };

    fitWordmark();
    document.fonts?.ready?.then(fitWordmark);

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer
      className="relative w-full min-h-[100dvh] bg-[#0A0A0A] text-white flex flex-col justify-between gap-16 pt-24 sm:pt-28 pb-0 overflow-hidden"
    >

      {/* Top Closing CTA Block */}
      <div className="relative z-10 site-container">
        <ScrollReveal variant="clip" delayMs={0}>
          <div className="rounded-3xl bg-[#C7F711] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl space-y-3">
              <ScrollReveal delayMs={120}>
                <p className="text-xs font-medium text-[#0A0A0A]/65">
                  See you on the glass
                </p>
              </ScrollReveal>
              <ScrollReveal delayMs={200}>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#0A0A0A]">
                  Play smarter.
                  <br />
                  Rally{' '}
                  <HeadingCapsule
                    src={MEDIA_ASSETS.capsuleFooterGlass}
                    tone="light"
                    widthClass="w-[1.52em]"
                    imageClassName="object-center"
                  />{' '}
                  harder. Belong here.
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delayMs={280} className="flex flex-wrap items-center justify-end gap-4 shrink-0">
              <button
                type="button"
                onClick={() =>
                  requestBooking('Book a Padel Court', 'Welcome to Cadence Padel Club')
                }
                className="press-feedback group inline-flex items-center gap-3 bg-[#0A0A0A] hover:bg-[#1E1E1E] text-white ps-6 pe-2 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                <span>Book a court</span>
                <span
                  className="w-8 h-8 rounded-full bg-[#C7F711] text-[#0A0A0A] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </ScrollReveal>
          </div>
        </ScrollReveal>

        {/* 4-column directory */}
        <div className="pt-16 sm:pt-20 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between gap-12 items-start">
          <ScrollReveal delayMs={80} className="space-y-2.5">
            <p className="text-xs font-medium text-white">
              Visit &amp; Hours
            </p>
            <p className="text-sm text-white/45 leading-relaxed">
              San Diego Harbor Panoramic Courts
            </p>
            <p className="text-xs text-white/45">
              Open daily 06:00 AM – 10:30 PM
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={160} className="space-y-2.5">
            <p className="text-xs font-medium text-white">
              Directory
            </p>
            <div className="flex flex-col gap-2">
              {FOOTER_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToSection(item.id)}
                  className="text-start text-sm text-white/45 hover:text-[#C7F711] w-fit cursor-pointer transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={240} className="space-y-2.5">
            <p className="text-xs font-medium text-white">
              Social
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/45 hover:text-[#C7F711] w-fit transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/45 hover:text-[#C7F711] w-fit transition-colors"
              >
                Twitter
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/45 hover:text-[#C7F711] w-fit transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/45 hover:text-[#C7F711] w-fit transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={320} className="space-y-2.5">
            <p className="text-xs font-medium text-white">
              Contact
            </p>
            <p className="text-sm text-white/45">hello@cadencepadel.com</p>
            <button
              type="button"
              onClick={() => navigateToSection('faq')}
              className="press-feedback text-xs font-medium text-white/45 hover:text-[#C7F711] underline underline-offset-4 cursor-pointer"
            >
              Court FAQ
            </button>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Monumental Edge-to-Edge Wordmark flush to bottom */}
      <ScrollReveal delayMs={180} className="relative z-10 site-container leading-none">
        <div className="w-full select-none leading-none" aria-label="CADENCE">
          <svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMax meet"
            className="w-full h-auto block overflow-visible drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]"
            role="img"
            aria-label="CADENCE"
          >
            <text
              ref={wordmarkTextRef}
              x="0"
              y="100"
              fill="#FFFFFF"
              className="font-display font-bold"
              style={{ fontSize: '100px', letterSpacing: '-0.055em' }}
            >
              CADENCE
            </text>
          </svg>
        </div>
      </ScrollReveal>
    </footer>
  );
}
