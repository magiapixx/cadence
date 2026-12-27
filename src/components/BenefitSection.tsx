import { ArrowRight, Check } from 'lucide-react';
import { MEDIA_ASSETS, MEMBERSHIP_PLANS } from '../utils/grangerData';
import { requestBooking } from '../utils/siteEvents';
import { HeadingCapsule } from './HeadingCapsule';
import { ScrollReveal } from './MotionPrimitives';

export function BenefitSection() {
  return (
    <section
      id="membership"
      className="w-full bg-[#F5F6F2] text-[#0A0A0A] py-28 sm:py-32 lg:py-40"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <ScrollReveal delayMs={0}>
              <p className="text-xs font-medium text-neutral-500">
                07. Membership
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={90}>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A0A0A]">
                Simple plans
                <br className="hidden sm:block" /> for every{' '}
                <HeadingCapsule
                  src={MEDIA_ASSETS.capsuleMembershipGrip}
                  imageClassName="object-center"
                />{' '}
                player.
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={180}>
            <p className="text-sm sm:text-[15px] text-neutral-600 max-w-sm leading-relaxed">
              Flexible monthly club tiers — book courts solo, with a pair, or cancel anytime.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-9 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isFeatured = plan.variant === 'cobalt';

            return (
              <ScrollReveal key={plan.id} variant="clip" delayMs={140 + idx * 120} className="h-full">
                <article
                  className={`card-lift rounded-2xl p-8 sm:p-10 flex flex-col justify-between h-full ${
                    isFeatured
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-[#0A0A0A]'
                  }`}
                >
                  <div className="space-y-7">
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span
                        className={`font-semibold ${
                          isFeatured ? 'text-[#C7F711]' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span className={isFeatured ? 'text-white/55' : 'text-neutral-400'}>
                        {plan.cadence}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl font-medium tracking-tight">
                        {plan.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed max-w-sm ${
                          isFeatured ? 'text-white/68' : 'text-neutral-600'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-5xl font-medium tracking-[-0.035em] tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm ${
                          isFeatured ? 'text-white/55' : 'text-neutral-400'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <ul className="space-y-3.5 pt-7">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-3 text-sm ${
                            isFeatured ? 'text-white/85' : 'text-neutral-700'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#C7F711]' : 'text-[#0A0A0A]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 space-y-3">
                    <button
                      type="button"
                      onClick={() =>
                        requestBooking(
                          `${plan.title} Membership (${plan.price}/mo)`,
                          plan.subtitle
                        )
                      }
                      className={`press-feedback group w-full ps-6 pe-2 py-2 rounded-full inline-flex items-center justify-between text-xs sm:text-[13px] font-semibold cursor-pointer ${
                        isFeatured
                          ? 'bg-[#C7F711] text-[#0A0A0A] hover:bg-[#D4FF2B]'
                          : 'bg-[#0A0A0A] text-white hover:bg-neutral-800'
                      }`}
                    >
                      <span>Choose {plan.title}</span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${
                          isFeatured
                            ? 'bg-[#0A0A0A] text-[#C7F711]'
                            : 'bg-[#C7F711] text-[#0A0A0A]'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                    <p
                      className={`text-xs text-center ${
                        isFeatured ? 'text-white/50' : 'text-neutral-500'
                      }`}
                    >
                      {plan.footerNote}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
