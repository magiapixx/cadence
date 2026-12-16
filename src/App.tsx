import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { HeroSection } from './components/HeroSection';
import { BenefitSection } from './components/BenefitSection';
import { ProgramSection } from './components/ProgramSection';
import { FeaturesSection } from './components/FeaturesSection';
import { CurrentEventsSection } from './components/CurrentEventsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FooterSection } from './components/FooterSection';
import { BookingModal } from './components/BookingModal';
import { CurrentEventItem } from './utils/grangerData';

gsap.registerPlugin(ScrollTrigger);

interface ModalState {
  isOpen: boolean;
  contextLabel: string;
  subtitle?: string;
}

export default function App() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    contextLabel: '',
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -32 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (contextLabel: string, subtitle?: string) => {
    setModalState({
      isOpen: true,
      contextLabel,
      subtitle,
    });
  };

  const handleSelectEvent = (event: CurrentEventItem) => {
    handleOpenBooking(
      event.title,
      `${event.date} · ${event.location} · ${event.spotsLeft} spots remaining`
    );
  };

  return (
    <div
      ref={mainRef}
      className="min-h-screen bg-[#EBECEF] text-[#0B0C0E]"
    >
      <main className="w-full">
        <HeroSection
          onNavigate={handleNavigate}
          onOpenBooking={(label) => handleOpenBooking(label)}
        />

        <div className="max-w-[1408px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16 sm:space-y-20 lg:space-y-24 py-16 sm:py-20 lg:py-24">
          <ProgramSection
            onOpenBooking={(label) => handleOpenBooking(label)}
          />

          <FeaturesSection
            onOpenBooking={(label) => handleOpenBooking(label)}
          />

          <CurrentEventsSection onSelectEvent={handleSelectEvent} />

          <TestimonialsSection
            onOpenBooking={(label) => handleOpenBooking(label)}
          />

          <BenefitSection
            onOpenBooking={(label) => handleOpenBooking(label)}
          />
        </div>

        <FooterSection
          onNavigate={handleNavigate}
          onOpenBooking={(label) => handleOpenBooking(label)}
        />
      </main>

      <BookingModal
        isOpen={modalState.isOpen}
        contextLabel={modalState.contextLabel}
        subtitle={modalState.subtitle}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
