import { useEffect, useState } from 'react';
import { MEDIA_ASSETS } from '../utils/grangerData';
import { isMotionDisabled } from '../utils/motion';

const LOADER_SLIDES = [
  {
    src: MEDIA_ASSETS.facilityGlassIndoor,
    alt: 'Indoor panoramic glass padel courts',
    position: 'object-center',
  },
  {
    src: MEDIA_ASSETS.facilityFloodlitNight,
    alt: 'Floodlit twilight padel doubles match',
    position: 'object-center',
  },
  {
    src: MEDIA_ASSETS.facilityCoastalLounge,
    alt: 'Coastal stone terrace overlooking blue glass padel courts',
    position: 'object-center',
  },
  {
    src: MEDIA_ASSETS.facilityShowArena,
    alt: 'Championship center-court indoor padel stadium',
    position: 'object-center',
  },
  {
    // Exact final frame matches HeroSection background image & framing
    src: MEDIA_ASSETS.heroPadelSunsetPro,
    alt: 'Padel player leaping mid-air to hit an overhead smash on a coastal sunset glass court',
    position: 'object-[72%_28%] lg:object-[center_35%]',
  },
] as const;

const TOTAL_DURATION_MS = 3200;

function slideIndexForProgress(progress: number): number {
  if (progress >= 76) return 4; // Hero sunset image enters earlier and zooms out to 1.02 by 100%
  if (progress >= 57) return 3;
  if (progress >= 38) return 2;
  if (progress >= 19) return 1;
  return 0;
}

export function PageLoader() {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>(() =>
    isMotionDisabled() ? 'done' : 'loading'
  );
  const [progress, setProgress] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (isMotionDisabled()) {
      document.documentElement.dataset.loaderState = 'done';
      setPhase('done');
      return;
    }

    document.documentElement.dataset.loaderState = 'loading';
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Preload all loader slide WebPs silently
    LOADER_SLIDES.forEach((slide) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = slide.src;
    });

    let rafId = 0;
    let revealTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / TOTAL_DURATION_MS);
      // Smooth cubic easing near 0 and 100 for editorial feel
      const eased = raw < 0.5
        ? 2 * raw * raw
        : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const pct = Math.min(100, Math.round(eased * 100));

      setProgress(pct);
      setActiveSlide(slideIndexForProgress(pct));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setActiveSlide(LOADER_SLIDES.length - 1);
        // Settle 420ms on the zoomed-out hero frame at 100%, then dissolve HUD & slowly reveal hero UI
        revealTimer = window.setTimeout(() => {
          setPhase('revealing');
          document.body.style.overflow = prevOverflow;
          document.documentElement.dataset.loaderState = 'done';
          window.dispatchEvent(new CustomEvent('cadence:loader-done'));
          doneTimer = window.setTimeout(() => {
            setPhase('done');
          }, 1150);
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  const isRevealing = phase === 'revealing';

  return (
    <div
      id="page-loader"
      role="status"
      aria-live="polite"
      aria-label={`Loading Cadence Padel Club ${progress}%`}
      className={`fixed inset-0 z-50 h-[100dvh] w-full bg-[#0A0A0A] overflow-hidden transition-opacity duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isRevealing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Fullscreen 100vh Slideshow Images */}
      {LOADER_SLIDES.map((slide, idx) => {
        const isCurrent = idx === activeSlide;
        const isHeroSlide = idx === LOADER_SLIDES.length - 1;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            aria-hidden="true"
            decoding={isHeroSlide ? 'sync' : 'async'}
            fetchPriority={isHeroSlide ? 'high' : 'auto'}
            className={`absolute inset-0 w-full h-full object-cover ${slide.position} will-change-[opacity,transform] ${
              isCurrent ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isHeroSlide
                ? isCurrent
                  ? 'scale(1.02)'
                  : 'scale(1.18)'
                : isCurrent
                  ? 'scale(1.02)'
                  : 'scale(1.06)',
              transition: isHeroSlide
                ? 'opacity 360ms ease-out, transform 1800ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'opacity 240ms ease-out, transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        );
      })}

      {/* Exact matching Hero gradient scrims so 100% -> Hero background dissolve is seamless */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-[#0A0A0A]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/12 to-[#0A0A0A]/30"
        aria-hidden="true"
      />

      {/* Minimal Editorial HUD (fades out smoothly at reveal) */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-end transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isRevealing ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="site-container pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-[max(4rem,env(safe-area-inset-bottom))] flex items-end justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
              Cadence
            </p>
            <p className="text-xs text-white/60 tracking-wide">
              Panoramic Padel Club
            </p>
          </div>

          <p className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-white tabular-nums leading-none">
            {String(progress).padStart(2, '0')}
            <span className="text-[#C7F711] text-2xl sm:text-3xl ms-0.5">%</span>
          </p>
        </div>

        {/* Bottom razor-thin lime progress bar */}
        <div className="w-full h-[3px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#C7F711] origin-left will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
