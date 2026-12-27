import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { isMotionDisabled } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

if (!isMotionDisabled()) {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
    smoothWheel: true,
  });
  window.cadenceLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  const cleanup = () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    window.cadenceLenis = undefined;
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('pagehide', cleanup, { once: true });

  if (import.meta.hot) {
    import.meta.hot.dispose(cleanup);
  }
}
