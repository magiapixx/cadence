import { useRef, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import {
  BENEFIT_ACCORDION,
  BENEFIT_TOPICS,
  MEDIA_ASSETS,
} from '../utils/grangerData';
import { useSectionAppear } from '../utils/useSectionAppear';
import { requestBooking } from '../utils/siteEvents';

interface BenefitSectionProps {
  onOpenBooking?: (contextLabel: string) => void;
}

export function BenefitSection({ onOpenBooking }: BenefitSectionProps) {
  const openBooking = onOpenBooking ?? requestBooking;
  const [selectedTopicId, setSelectedTopicId] = useState<string>(BENEFIT_TOPICS[0].id);
  const [openAccordionId, setOpenAccordionId] = useState<string>(BENEFIT_ACCORDION[0].id);

  const sectionRef = useRef<HTMLElement | null>(null);
  const clayCourtImgRef = useRef<HTMLImageElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightTextRef = useRef<HTMLDivElement | null>(null);
  const imageCaptionRef = useRef<HTMLDivElement | null>(null);
  const imageMetricRef = useRef<HTMLDivElement | null>(null);

  useSectionAppear({
    sectionRef,
    imageRefs: [clayCourtImgRef],
    textRefs: [leftColRef, rightTextRef, imageCaptionRef, imageMetricRef],
    start: 'top 82%',
  });

  return (
    <section
      ref={sectionRef}
      id="benefit"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left Column: Flexible Activity & Accordion */}
        <div ref={leftColRef} className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-600 mb-4">
              The Benefit
            </p>
            <h2 className="font-display text-3xl sm:text-[40px] font-semibold tracking-tight leading-[1.1] text-[#0B0C0E]">
              Explore{' '}
              <span className="inline-flex align-middle mx-1 w-14 h-9 rounded-full overflow-hidden border border-black/10 shadow-xs">
                <img
                  src={MEDIA_ASSETS.greenCourt}
                  alt="Tennis balls on green court"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover will-change-transform"
                />
              </span>{' '}
              our flexible way of activity.
            </h2>

            {/* Interactive Topic Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Benefit focus areas">
              {BENEFIT_TOPICS.map((topic) => {
                const active = topic.id === selectedTopicId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400] ${
                      active
                        ? 'bg-[#0B0C0E] text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-black/8'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion Card */}
          <div className="bg-white rounded-[24px] p-6 sm:p-7 border border-black/6">
            {BENEFIT_ACCORDION.map((item, idx) => {
              const isOpen = openAccordionId === item.id;
              const panelId = `benefit-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={idx > 0 ? 'pt-4 mt-4 border-t border-black/8' : ''}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenAccordionId(isOpen ? '' : item.id)
                    }
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5400]"
                  >
                    <span className="font-display text-lg font-semibold text-[#0B0C0E] group-hover:text-[#FF5400] transition-colors">
                      {item.title}
                    </span>
                    <span className="relative w-8 h-8 rounded-full flex items-center justify-center text-slate-700 group-hover:bg-slate-100 transition-colors shrink-0">
                      <Plus
                        className={`w-4 h-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                        }`}
                        aria-hidden="true"
                      />
                      <Minus
                        className={`w-4 h-4 absolute transition-all duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pt-2.5 pr-8 text-sm text-slate-600 leading-relaxed space-y-1 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isOpen ? 'translate-y-0' : '-translate-y-2'
                        }`}
                      >
                        <p>{item.content}</p>
                        <p className="text-xs font-medium text-slate-500">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Visionary Precision Play Card */}
        <div className="lg:col-span-7">
          <div className="h-full bg-white rounded-[28px] p-7 sm:p-9 border border-black/6 grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch">
            <div ref={rightTextRef} className="md:col-span-6 flex flex-col justify-between gap-8 py-1">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  EST — 1997
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Smart features designed to move with you — fast, flexible, and built for everyday action.
                </p>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold tracking-tight leading-[1.12] text-[#0B0C0E] mb-5">
                  Visionary
                  <br />
                  Precision Play
                </h3>
                <button
                  type="button"
                  onClick={() => openBooking('Visionary Precision Play Membership')}
                  className="inline-flex items-center justify-between gap-5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#FF5400] text-white text-sm font-semibold hover:bg-[#E04A00] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E]"
                >
                  <span className="whitespace-nowrap">Join Now</span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="md:col-span-6 relative rounded-[22px] overflow-hidden min-h-[340px]">
              <img
                ref={clayCourtImgRef}
                src={MEDIA_ASSETS.clayCourt}
                alt="Neon tennis balls near white baseline on terracotta clay court"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
              />

              {/* Top metadata caption */}
              <div ref={imageCaptionRef} className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-[#0B0C0E] px-3.5 py-1.5 rounded-lg text-xs font-semibold">
                February Drop
              </div>

              {/* Bottom Court Metric Widget */}
              <div ref={imageMetricRef} className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 text-[#0B0C0E] shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Tennis Outdoor</span>
                  <span>Member Index</span>
                </div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-display text-2xl font-bold tabular-nums">
                    86%
                  </span>
                  <span className="text-xs font-medium text-slate-600">
                    Active Retention
                  </span>
                </div>
                <div className="w-full h-7 rounded-lg bg-[#167EAD] text-white text-xs font-semibold flex items-center justify-center">
                  Court Boost Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
