import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { navigateToSection, requestBooking } from '../utils/siteEvents';
import { useParallaxOffset } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Sessions', id: 'sessions' },
  { label: 'Coaches', id: 'coaches' },
  { label: 'Membership', id: 'membership' },
] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const navGroupRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);

  const parallaxY = useParallaxOffset(0.08);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        navGroupRef.current &&
        !navGroupRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const checkSurfaceContrast = () => {
      const heroEl = heroRef.current;
      const expEl = document.querySelector('#experience');
      const footerEl = document.querySelector('footer');
      const probeY = 48;

      const overHero = heroEl
        ? heroEl.getBoundingClientRect().bottom > probeY
        : true;
      const overDarkExperience = expEl
        ? (() => {
            const r = expEl.getBoundingClientRect();
            const isLightCompetition =
              expEl.getAttribute('data-active-competition') === '1';
            return r.top <= probeY && r.bottom > probeY && !isLightCompetition;
          })()
        : false;
      const overFooter = footerEl
        ? footerEl.getBoundingClientRect().top <= probeY
        : false;

      setIsOverLight(!overHero && !overDarkExperience && !overFooter);
    };

    checkSurfaceContrast();
    const expEl = document.querySelector('#experience');
    const attrObserver = expEl
      ? new MutationObserver(checkSurfaceContrast)
      : null;
    if (expEl && attrObserver) {
      attrObserver.observe(expEl, {
        attributes: true,
        attributeFilter: ['data-active-competition'],
      });
    }

    window.addEventListener('scroll', checkSurfaceContrast, { passive: true });
    window.addEventListener('resize', checkSurfaceContrast);
    return () => {
      attrObserver?.disconnect();
      window.removeEventListener('scroll', checkSurfaceContrast);
      window.removeEventListener('resize', checkSurfaceContrast);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    navigateToSection(id);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Full-width borderless frosted glass navigation bar */}
      <div className="fixed top-0 inset-x-0 z-40 w-full pt-[max(1.5rem,env(safe-area-inset-top))] pointer-events-none">
        <div className="site-container pointer-events-none">
          <div
            ref={navGroupRef}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsMenuOpen(false);
              }
            }}
            className="relative w-full pointer-events-auto"
          >
            <nav
              ref={navRef}
              aria-label="Primary navigation"
              data-hero-ui="nav"
              data-open={isMenuOpen}
              data-surface={isOverLight ? 'light' : 'dark'}
              className={`w-full h-14 sm:h-[62px] px-5 sm:px-8 rounded-full backdrop-blur-xl text-white flex items-center justify-between gap-4 transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOverLight
                  ? 'bg-[#0A0A0A]/82 shadow-[0_12px_36px_rgba(10,10,10,0.2)]'
                  : 'bg-white/10 shadow-[0_10px_36px_rgba(0,0,0,0.28)]'
              }`}
            >
              {/* Left: Cadence wordmark */}
              <button
                type="button"
                onClick={() => handleNavClick('top')}
                aria-label="Cadence Padel Club home"
                className="press-feedback font-display text-lg sm:text-[21px] font-semibold leading-none tracking-[-0.02em] text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cadence
              </button>

              {/* Right: Desktop horizontal nav links + Mobile menu trigger */}
              <div className="flex items-center shrink-0">
                <div className="hidden md:flex items-center gap-6 lg:gap-9">
                  {NAV_ITEMS.map(({ label, id }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavClick(id)}
                      className="press-feedback text-sm font-medium text-white/85 hover:text-white whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleMenuToggle}
                  aria-expanded={isMenuOpen}
                  aria-controls="primary-nav-dropdown"
                  aria-label="Menu"
                  className="md:hidden press-feedback px-2.5 py-1.5 text-[13px] font-medium text-white/90 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Menu
                </button>
              </div>
            </nav>

            {/* Mobile-only click dropdown */}
            <div
              className={`md:hidden absolute top-full inset-x-0 pt-2.5 ${
                isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div
                id="primary-nav-dropdown"
                aria-hidden={!isMenuOpen}
                className={`w-full rounded-3xl backdrop-blur-2xl p-2 origin-top will-change-[opacity,transform] transition-[opacity,transform,background-color,box-shadow] duration-[300ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOverLight
                    ? 'bg-[#0A0A0A]/88 shadow-[0_18px_48px_rgba(10,10,10,0.28)]'
                    : 'bg-[#0A0A0A]/82 shadow-[0_18px_48px_rgba(0,0,0,0.42)]'
                } ${
                  isMenuOpen
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 -translate-y-2'
                }`}
              >
                <div className="flex flex-col items-stretch">
                  {NAV_ITEMS.map(({ label, id }, index) => (
                    <button
                      key={id}
                      type="button"
                      tabIndex={isMenuOpen ? 0 : -1}
                      onClick={() => handleNavClick(id)}
                      style={{
                        transitionDelay: isMenuOpen ? `${index * 28}ms` : '0ms',
                      }}
                      className={`press-feedback w-full text-center px-4 py-2.5 rounded-2xl text-sm font-medium text-white/85 hover:text-white hover:bg-white/10 transition-[opacity,transform,background-color,color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                        isMenuOpen
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-1'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        id="top"
        ref={heroRef}
        className="relative w-full h-[100dvh] min-h-[680px] bg-[#0A0A0A] text-white overflow-hidden flex flex-col justify-end"
      >
        {/* Full-bleed padel action photography */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={MEDIA_ASSETS.heroPadelSunsetPro}
            alt="Padel player leaping mid-air to hit an overhead smash on a coastal sunset glass court"
            width={1376}
            height={768}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            style={{
              transform: `translate3d(0, ${Math.min(parallaxY, 64)}px, 0) scale(1.02)`,
            }}
            className="w-full h-full object-cover object-[72%_28%] lg:object-[center_35%] will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-[#0A0A0A]/10"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/12 to-[#0A0A0A]/30"
            aria-hidden="true"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 site-container pb-[max(3rem,env(safe-area-inset-bottom))] sm:pb-[max(5rem,env(safe-area-inset-bottom))]">
          <div
            ref={mainRef}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-20"
          >
            <div className="max-w-3xl">
              <h1
                data-hero-ui="headline"
                className="font-display text-[clamp(2.85rem,5.8vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.04em] text-white"
              >
                Own the Glass
                <br />
                Find Your Pair
              </h1>
            </div>

            <div className="max-w-md space-y-7 lg:text-start">
              <p
                data-hero-ui="copy"
                className="text-sm sm:text-base text-white/78 leading-relaxed"
              >
                Twelve panoramic blue glass courts, level-matched Americano nights, and coached clinics built for effortless rallies and coastal club energy.
              </p>

              <div data-hero-ui="cta">
                <button
                  type="button"
                  onClick={() =>
                    requestBooking('First-Timer Padel Trial', 'Includes demo racket & fresh balls')
                  }
                  className="press-feedback group inline-flex items-center justify-between gap-6 bg-[#C7F711] hover:bg-[#D4FF2B] text-[#0A0A0A] ps-7 pe-2 py-2 rounded-full text-sm font-semibold tracking-[-0.01em] shadow-[0_12px_32px_rgba(199,247,17,0.18)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book a trial session</span>
                  <span
                    className="w-9 h-9 rounded-full bg-[#0A0A0A] text-[#C7F711] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
