import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { requestBooking } from '../utils/siteEvents';
import { isMotionDisabled } from '../utils/motion';
import { useInView } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function CurrentEventsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panel1Ref = useRef<HTMLDivElement | null>(null);
  const panel2Ref = useRef<HTMLDivElement | null>(null);
  const img2Ref = useRef<HTMLImageElement | null>(null);
  const copy1Ref = useRef<HTMLDivElement | null>(null);
  const copy2Ref = useRef<HTMLDivElement | null>(null);
  const activeSlideRef = useRef<0 | 1>(0);

  const [activeSlide, setActiveSlide] = useState<0 | 1>(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { ref: stageInViewRef, inView: stageInView } = useInView({
    threshold: 0.06,
    rootMargin: '0px 0px -20px 0px',
  });

  useEffect(() => {
    if (isMotionDisabled()) {
      setReducedMotion(true);
      return;
    }

    const sectionEl = sectionRef.current;
    if (
      !sectionEl ||
      !panel1Ref.current ||
      !panel2Ref.current ||
      !img2Ref.current ||
      !copy1Ref.current ||
      !copy2Ref.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(panel1Ref.current, { scale: 1, yPercent: 0, opacity: 1 });
      gsap.set(copy1Ref.current, { opacity: 1, y: 0 });
      gsap.set(panel2Ref.current, { yPercent: 100 });
      gsap.set(img2Ref.current, { scale: 1.07 });
      gsap.set(copy2Ref.current, { opacity: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next: 0 | 1 = self.progress >= 0.45 ? 1 : 0;
            if (activeSlideRef.current !== next) {
              activeSlideRef.current = next;
              setActiveSlide(next);
            }
          },
        },
      });

      // Brief settle on Competition 1 before rising transition
      tl.to({}, { duration: 0.06 });
      // Competition 1 recedes softly while Competition 2 rises into frame
      tl.to(
        panel1Ref.current,
        { scale: 0.94, yPercent: -6, opacity: 0.45, duration: 0.7, ease: 'none' },
        0.06
      );
      tl.to(
        copy1Ref.current,
        { opacity: 0, y: -20, duration: 0.24, ease: 'power1.out' },
        0.06
      );
      tl.to(
        panel2Ref.current,
        { yPercent: 0, duration: 0.7, ease: 'none' },
        0.06
      );
      tl.to(
        img2Ref.current,
        { scale: 1, duration: 0.7, ease: 'none' },
        0.06
      );
      tl.to(
        copy2Ref.current,
        { opacity: 1, y: 0, duration: 0.3, ease: 'power1.out' },
        0.48
      );
      // Crisp hold on Competition 2 before continuing down the page
      tl.to({}, { duration: 0.22 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToCompetition = (target: 0 | 1) => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;
    const rect = sectionEl.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const maxOffset = Math.max(0, sectionEl.offsetHeight - window.innerHeight);
    const targetY = target === 0 ? sectionTop : sectionTop + maxOffset;
    if (window.cadenceLenis) {
      window.cadenceLenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  if (reducedMotion) {
    return (
      <section id="experience" className="w-full overflow-hidden">
        {/* Competition 1 */}
        <div className="relative w-full bg-[#0A0A0A] text-white flex flex-col justify-end lg:h-[min(100dvh,56.25vw)] lg:min-h-[680px] pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
          <div className="relative lg:absolute lg:inset-0 z-0 aspect-video lg:aspect-auto w-full overflow-hidden">
            <img
              src="/images/padel/tournament-2027.webp"
              alt="Padel New Season Tournament 2027 — July 18 to 20 at Padel Club"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent" />
          </div>
          <div className="relative z-10 site-container pt-6 lg:pt-0">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs sm:text-[13px] font-medium text-white/80 tabular-nums">
                  Jul 18–20, 2027 · Padel Club · Balanced Skill Brackets
                </p>
                <p className="text-[15px] sm:text-base text-white/92 leading-relaxed">
                  Three days of summer outdoor doubles under floodlights, featuring open bracket qualifiers and championship court finals.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  requestBooking('Padel Tournament 2027', 'New Season · Jul 18–20, 2027 · Padel Club')
                }
                className="press-feedback group inline-flex items-center gap-3 bg-[#C7F711] hover:bg-[#D4FF2B] text-[#0A0A0A] ps-7 pe-2 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 w-fit cursor-pointer"
              >
                <span>Join now!</span>
                <span className="w-8 h-8 rounded-full bg-[#0A0A0A] text-[#C7F711] flex items-center justify-center" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Competition 2 */}
        <div className="relative w-full bg-[#F2F4F7] text-[#0A0A0A] flex flex-col justify-end lg:h-[min(100dvh,56.25vw)] lg:min-h-[680px] pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
          <div className="relative lg:absolute lg:inset-0 z-0 aspect-video lg:aspect-auto w-full overflow-hidden">
            <img
              src="/images/padel/tournament-teen-cup.webp"
              alt="Padel Cup Teen Edition tournament featuring sky-blue padel ball"
              width={1344}
              height={756}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#F2F4F7]/94 via-[#F2F4F7]/65 to-transparent" />
          </div>
          <div className="relative z-10 site-container pt-6 lg:pt-0">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
              <div className="space-y-2 max-w-md">
                <p className="text-xs sm:text-[13px] font-medium text-[#0A0A0A]/65 tabular-nums">
                  Ages 13–18 · Junior Showcase · Padel Club
                </p>
                <p className="text-[15px] sm:text-base text-[#0A0A0A]/88 leading-relaxed">
                  Fast-paced youth singles and doubles brackets built for rising players to compete, connect, and lift the Teen Edition cup.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  requestBooking('Padel Cup · Teen Edition', 'Ages 13–18 · Junior Showcase · Padel Club')
                }
                className="press-feedback group inline-flex items-center gap-3 bg-[#0088EE] hover:bg-[#0076D6] text-white ps-7 pe-2 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 w-fit cursor-pointer"
              >
                <span>Join Teen Cup!</span>
                <span className="w-8 h-8 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-active-competition={activeSlide}
      className="relative w-full h-[200dvh] bg-[#0A0A0A]"
    >
      {/* Sticky Full-Viewport ScrollTrigger Stage */}
      <div
        ref={stageInViewRef}
        className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#0A0A0A]"
      >
        {/* Subtle interactive progress indicator on right edge */}
        <div
          data-revealed={stageInView ? 'true' : 'false'}
          style={{ transitionDelay: '320ms' }}
          className="scroll-reveal absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2.5"
          role="group"
          aria-label="Competition showcase selector"
        >
          <button
            type="button"
            onClick={() => jumpToCompetition(0)}
            aria-label="View Padel New Season Tournament 2027"
            aria-pressed={activeSlide === 0}
            className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeSlide === 0
                ? 'h-7 bg-[#C7F711]'
                : 'h-2.5 bg-[#0A0A0A]/25 hover:bg-[#0A0A0A]/50'
            }`}
          />
          <button
            type="button"
            onClick={() => jumpToCompetition(1)}
            aria-label="View Padel Cup Teen Edition"
            aria-pressed={activeSlide === 1}
            className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeSlide === 1
                ? 'h-7 bg-[#0088EE]'
                : 'h-2.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        </div>

        {/* Showcase 01: Padel New Season Tournament 2027 */}
        <div
          ref={panel1Ref}
          aria-hidden={activeSlide !== 0}
          className={`absolute inset-0 z-10 bg-[#0A0A0A] text-white flex flex-col justify-between lg:justify-end pb-8 sm:pb-10 lg:pb-12 pt-24 lg:pt-0 overflow-hidden will-change-transform ${
            activeSlide === 0 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div
            data-revealed={stageInView ? 'true' : 'false'}
            className="scroll-reveal-clip my-auto lg:my-0 lg:absolute lg:inset-0 z-0 aspect-video lg:aspect-auto w-full overflow-hidden"
          >
            <img
              src="/images/padel/tournament-2027.webp"
              alt="Padel New Season Tournament 2027 — July 18 to 20 at Padel Club"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0A]/35 to-transparent"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div ref={copy1Ref} className="relative z-10 site-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-12">
              <div className="space-y-2 max-w-xl">
                <p
                  data-revealed={stageInView ? 'true' : 'false'}
                  style={{ transitionDelay: '120ms' }}
                  className="scroll-reveal text-xs sm:text-[13px] font-medium text-white/80 tabular-nums"
                >
                  Jul 18–20, 2027 · Padel Club · Balanced Skill Brackets
                </p>
                <p
                  data-revealed={stageInView ? 'true' : 'false'}
                  style={{ transitionDelay: '220ms' }}
                  className="scroll-reveal text-[15px] sm:text-base text-white/92 leading-relaxed"
                >
                  Three days of summer outdoor doubles under floodlights, featuring open bracket qualifiers and championship court finals.
                </p>
              </div>

              <div
                data-revealed={stageInView ? 'true' : 'false'}
                style={{ transitionDelay: '340ms' }}
                className="scroll-reveal"
              >
                <button
                  type="button"
                  tabIndex={activeSlide === 0 ? 0 : -1}
                  onClick={() =>
                    requestBooking(
                      'Padel Tournament 2027',
                      'New Season · Jul 18–20, 2027 · Padel Club'
                    )
                  }
                  className="press-feedback group inline-flex items-center gap-3 bg-[#C7F711] hover:bg-[#D4FF2B] text-[#0A0A0A] ps-7 pe-2 py-2 rounded-full text-xs sm:text-[13px] font-semibold shadow-[0_12px_32px_rgba(10,10,10,0.38)] whitespace-nowrap shrink-0 w-fit cursor-pointer"
                >
                  <span>Join now!</span>
                  <span
                    className="w-8 h-8 rounded-full bg-[#0A0A0A] text-[#C7F711] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Showcase 02: Padel Cup — Teen Edition */}
        <div
          ref={panel2Ref}
          aria-hidden={activeSlide !== 1}
          className={`absolute inset-0 z-20 bg-[#F2F4F7] text-[#0A0A0A] flex flex-col justify-between lg:justify-end pb-8 sm:pb-10 lg:pb-12 pt-24 lg:pt-0 overflow-hidden will-change-transform ${
            activeSlide === 1 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="my-auto lg:my-0 lg:absolute lg:inset-0 z-0 aspect-video lg:aspect-auto w-full overflow-hidden">
            <img
              ref={img2Ref}
              src="/images/padel/tournament-teen-cup.webp"
              alt="Padel Cup Teen Edition tournament featuring sky-blue padel ball"
              width={1344}
              height={756}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center will-change-transform"
            />
            <div
              className="hidden lg:block absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#F2F4F7]/95 via-[#F2F4F7]/70 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div ref={copy2Ref} className="relative z-10 site-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-12">
              <div className="space-y-2 max-w-md">
                <p className="text-xs sm:text-[13px] font-medium text-[#0A0A0A]/65 tabular-nums">
                  Ages 13–18 · Junior Showcase · Padel Club
                </p>
                <p className="text-[15px] sm:text-base text-[#0A0A0A]/88 leading-relaxed">
                  Fast-paced youth singles and doubles brackets built for rising players to compete, connect, and lift the Teen Edition cup.
                </p>
              </div>

              <button
                type="button"
                tabIndex={activeSlide === 1 ? 0 : -1}
                onClick={() =>
                  requestBooking(
                    'Padel Cup · Teen Edition',
                    'Ages 13–18 · Junior Showcase · Padel Club'
                  )
                }
                className="press-feedback group inline-flex items-center gap-3 bg-[#0088EE] hover:bg-[#0076D6] text-white ps-7 pe-2 py-2 rounded-full text-xs sm:text-[13px] font-semibold shadow-[0_12px_28px_rgba(0,136,238,0.28)] whitespace-nowrap shrink-0 w-fit cursor-pointer"
              >
                <span>Join Teen Cup!</span>
                <span
                  className="w-8 h-8 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
