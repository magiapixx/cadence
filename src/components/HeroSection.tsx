import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { navigateToSection, requestBooking } from '../utils/siteEvents';

interface HeroSectionProps {
  onNavigate?: (sectionId: string) => void;
  onOpenBooking?: (contextLabel: string) => void;
}

export function HeroSection({ onNavigate, onOpenBooking }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shouldRenderMenu, setShouldRenderMenu] = useState(false);
  const mobileMenuRef = useRef<HTMLElement | null>(null);
  const menuTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedRef = useRef(false);

  const heroBgRef = useRef<HTMLImageElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const heroWordmarkRef = useRef<HTMLParagraphElement | null>(null);

  const handleToggleMenu = () => {
    if (!mobileMenuOpen) {
      setShouldRenderMenu(true);
      setMobileMenuOpen(true);
    } else {
      setMobileMenuOpen(false);
    }
  };

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      if (heroBgRef.current) gsap.set(heroBgRef.current, { scale: 1.02, opacity: 1 });
      if (headerRef.current) gsap.set(headerRef.current, { opacity: 1, y: 0 });
      if (heroContentRef.current) gsap.set(heroContentRef.current, { opacity: 1, y: 0 });
      if (heroWordmarkRef.current) gsap.set(heroWordmarkRef.current, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();

    // 1. Initial zoom-out effect on the background image
    if (heroBgRef.current) {
      tl.fromTo(
        heroBgRef.current,
        { scale: 1.18, opacity: 0.85 },
        {
          scale: 1.02,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
        }
      );
    }

    // 2. Delayed appearance of header navigation and hero texts
    if (headerRef.current && heroContentRef.current && heroWordmarkRef.current) {
      tl.fromTo(
        [headerRef.current, heroContentRef.current, heroWordmarkRef.current],
        {
          opacity: 0,
          y: 32,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.18,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.6'
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const menuEl = mobileMenuRef.current;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    menuTimelineRef.current?.kill();
    menuTimelineRef.current = null;

    if (prefersReducedMotion || !menuEl) {
      if (!mobileMenuOpen) {
        setShouldRenderMenu(false);
      }
      return;
    }

    const links = Array.from(
      menuEl.querySelectorAll<HTMLElement>('.mobile-menu-link')
    );
    gsap.killTweensOf([menuEl, ...links]);

    if (mobileMenuOpen) {
      gsap.set(menuEl, { transformOrigin: 'top right' });
      const tl = gsap.timeline();
      tl.fromTo(
        menuEl,
        { opacity: 0, y: -14, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      ).fromTo(
        links,
        { opacity: 0, y: -8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        '-=0.26'
      );
      menuTimelineRef.current = tl;
    } else {
      const tl = gsap.timeline({
        onComplete: () => setShouldRenderMenu(false),
      });
      tl.to(links, {
        opacity: 0,
        y: -6,
        duration: 0.15,
        stagger: { each: 0.025, from: 'end' },
        ease: 'power2.in',
      }).to(
        menuEl,
        {
          opacity: 0,
          y: -10,
          scale: 0.96,
          duration: 0.22,
          ease: 'power2.in',
        },
        '-=0.08'
      );
      menuTimelineRef.current = tl;
    }

    return () => {
      menuTimelineRef.current?.kill();
      menuTimelineRef.current = null;
    };
  }, [mobileMenuOpen, shouldRenderMenu]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      navigateToSection(sectionId);
    }
  };

  const openBooking = onOpenBooking ?? requestBooking;

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#167EAD] text-white min-h-[100vh] flex flex-col justify-between"
    >
      {/* Background court & basketball photography with initial zoom-out */}
      <img
        ref={heroBgRef}
        src={MEDIA_ASSETS.heroCourt}
        alt="Ribbed orange basketball resting on a vivid blue outdoor court with yellow line"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center -scale-x-[1.02] scale-y-[1.02]"
      />
      {/* Balanced contrast scrims for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40"
      />

      {/* Top Navigation Bar — delayed appearance */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-16">
        <header ref={headerRef} className="flex items-center justify-between gap-3 sm:gap-8 pt-6 pb-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top');
            }}
            className="font-display text-xl lg:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            cadence
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 ml-auto text-sm font-medium text-white/90"
          >
            <a
              href="#program"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('program');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Program
            </a>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('features');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Product
            </a>
            <a
              href="#events"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('events');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Events
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about');
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking('Join the Community')}
              className="px-4 sm:px-5 py-2.5 rounded-full bg-[#FF5400] text-white text-[11px] sm:text-xs font-semibold tracking-[0.04em] hover:bg-[#E04A00] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              JOIN THE COMMUNITY
            </button>

            <button
              type="button"
              onClick={handleToggleMenu}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/25 transition-all duration-200 cursor-pointer"
            >
              <span
                className={`inline-flex transition-transform duration-200 ${
                  mobileMenuOpen ? 'rotate-90 scale-100' : 'rotate-0 scale-100'
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        </header>

        {/* Mobile Dropdown Navigation with GSAP appear & disappear */}
        {shouldRenderMenu && (
          <nav
            ref={mobileMenuRef}
            aria-label="Mobile"
            className="md:hidden absolute left-4 right-4 sm:left-8 sm:right-8 top-full mt-3 z-30 rounded-2xl bg-[#0B0C0E]/92 backdrop-blur-md p-4 flex flex-col gap-1 border border-white/15 shadow-xl"
          >
            {[
              { label: 'Program', id: 'program' },
              { label: 'Product', id: 'features' },
              { label: 'Events', id: 'events' },
              { label: 'About', id: 'about' },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="mobile-menu-link px-3 py-2.5 rounded-xl text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Mid Hero Statement — delayed appearance */}
      <div ref={heroContentRef} className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-16 my-auto py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.06] tracking-tight text-white">
            Find Your Pace. Build Your Tribe.
          </h1>
          <p className="mt-4 font-display text-lg sm:text-xl font-medium text-white tracking-tight">
            A community for every move.
          </p>
          <p className="mt-2.5 text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
            Discover your sport, meet like-minded people, and grow together through movement.
          </p>
        </div>
      </div>

      {/* Massive Display Wordmark across bottom — delayed appearance */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-16 pt-2 pb-6 overflow-x-clip select-none pointer-events-none">
        <p
          ref={heroWordmarkRef}
          aria-hidden="true"
          className="font-display font-bold tracking-[-0.05em] leading-[1.0] text-white text-[20vw] sm:text-[18vw] lg:text-[240px] xl:text-[292px] text-center"
        >
          Cadence
        </p>
      </div>
    </section>
  );
}
