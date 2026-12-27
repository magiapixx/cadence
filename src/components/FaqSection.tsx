import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS, MEDIA_ASSETS } from '../utils/grangerData';
import { HeadingCapsule } from './HeadingCapsule';
import { ScrollReveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="w-full bg-white text-[#0A0A0A] py-28 sm:py-32 lg:py-40"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3.5">
            <ScrollReveal delayMs={0}>
              <p className="text-xs font-medium text-neutral-500">
                08. FAQ
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={90}>
              <h2 className="font-display text-[clamp(1.95rem,2.9vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A0A0A]">
                Got{' '}
                <HeadingCapsule
                  src={MEDIA_ASSETS.capsuleFaqBalls}
                  widthClass="w-[1.45em]"
                  imageClassName="object-center"
                />{' '}
                questions?
                <br />
                We&apos;ve got answers.
              </h2>
            </ScrollReveal>
            <ScrollReveal delayMs={180}>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs pt-2">
                Everything you need to know before your first match, clinic, or Americano night.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <ScrollReveal key={item.id} delayMs={idx * 75}>
                  <article
                    className={`rounded-2xl transition-colors duration-200 ${
                      isOpen ? 'bg-[#F5F6F2]' : 'bg-[#F5F6F2]/55 hover:bg-[#F5F6F2]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="press-feedback w-full px-6 sm:px-7 py-5 flex items-center justify-between gap-6 text-start cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-medium tracking-tight text-[#0A0A0A]">
                        {item.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#C7F711] text-[#0A0A0A]'
                            : 'bg-neutral-100 text-neutral-500'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 sm:px-7 pb-6 text-sm sm:text-[15px] text-neutral-600 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
