export const MEDIA_ASSETS = {
  heroPadelCobalt: '/images/padel/padel-hero-cobalt.webp',
  heroPadelSunsetPro: '/images/padel/hero-padel-sunset.webp',
  courtPanoramic: '/images/padel/padel-court-panoramic.webp',
  courtOutdoor: '/images/padel/padel-court-outdoor.webp',
  sessionAmericano: '/images/padel/padel-session-americano.webp',
  portraitCoach: '/images/padel/coach-elena.webp',
  gearOverhead: '/images/padel/padel-gear-overhead.webp',
  padelBallTexture: '/images/padel/padel-ball-texture.webp',
  athleteSofia: '/images/padel/coach-sofia.webp',
  athleteMarcus: '/images/padel/coach-marcus.webp',
  athleteDevon: '/images/padel/coach-devon.webp',
  athleteCamille: '/images/padel/coach-camille.webp',
  athleteBenedeta: '/images/padel/avatar-benedeta.webp',
  aboutCenterAction: '/images/padel/about-center-action.webp',
  facilityGlassIndoor: '/images/padel/facility-glass-indoor.webp',
  facilityFloodlitNight: '/images/padel/facility-floodlit-night.webp',
  facilityCoastalLounge: '/images/padel/facility-coastal-lounge.webp',
  facilityShowArena: '/images/padel/facility-show-arena.webp',
  facilityVideoLab: '/images/padel/facility-video-lab.webp',
  avatarNadia: '/images/padel/avatar-nadia.webp',
  avatarClaire: '/images/padel/avatar-claire.webp',
  capsuleCoachesRally: '/images/padel/capsule-coaches-rally.webp',
  capsuleMembershipGrip: '/images/padel/capsule-membership-grip.webp',
  capsuleFaqBalls: '/images/padel/capsule-faq-balls.webp',
  capsuleFooterGlass: '/images/padel/capsule-footer-glass.webp',
} as const;

export interface SportDiscipline {
  id: number;
  name: string;
  coachHeadline: string;
  formatDetails: string;
  venueLabel: string;
  partnerTitle: string;
  location: string;
  entryBadge: string;
  entryLabel: string;
  scheduleInfo: string;
  image: string;
  ctaLabel: string;
}

export const SPORT_DISCIPLINES: SportDiscipline[] = [
  {
    id: 1,
    name: 'Center Panoramic',
    coachHeadline:
      'Frameless indoor glass show courts engineered with tour-grade blue mondoturf and zero-glare LED beams.',
    formatDetails: 'Indoor Show Courts · 10m Ceiling Clearance · Spectator Mezzanine',
    venueLabel: 'Indoor Arena',
    partnerTitle: 'Courts 01 – 04',
    location: 'Main Pavilion · Climate Controlled',
    entryBadge: 'Daily',
    entryLabel: 'Court Hire',
    scheduleInfo: '60 / 90 Min · Doubles',
    image: MEDIA_ASSETS.courtPanoramic,
    ctaLabel: 'BOOK COURT',
  },
  {
    id: 2,
    name: 'Coastal Outdoor',
    coachHeadline:
      'Open-air cobalt glass courts framed by stone lounges, ocean breeze, and golden-hour light.',
    formatDetails: 'Outdoor Glass Courts · Sunlit Stone Terrace & Recovery Lounge',
    venueLabel: 'Open-Air Terrace',
    partnerTitle: 'Courts 05 – 08',
    location: 'Harbor Terrace · Floodlit After Dusk',
    entryBadge: 'Daily',
    entryLabel: 'Open Booking',
    scheduleInfo: '60 / 90 Min · Doubles',
    image: MEDIA_ASSETS.courtOutdoor,
    ctaLabel: 'BOOK COURT',
  },
  {
    id: 3,
    name: 'Americano Arena',
    coachHeadline:
      'High-energy twilight doubles courts built for rotating social ladders and club night brackets.',
    formatDetails: 'Rotating Partner Formats · Balanced Skill Tiers · Live Scoring',
    venueLabel: 'Social Floodlit',
    partnerTitle: 'Courts 09 – 10',
    location: 'South Deck · Evening Mixers',
    entryBadge: 'Nightly',
    entryLabel: 'Open Mixers',
    scheduleInfo: '90 Min · 24-Pt Rounds',
    image: MEDIA_ASSETS.sessionAmericano,
    ctaLabel: 'JOIN MIXER',
  },
  {
    id: 4,
    name: 'Coaching Lab',
    coachHeadline:
      'Focused practice courts stocked with fresh pressureless balls, rebound targets, and demo carbon rackets.',
    formatDetails: 'Private & Semi-Private Clinics · Bandeja, Vibora & Wall Defense',
    venueLabel: 'Training Bay',
    partnerTitle: 'Courts 11 – 12',
    location: 'Academy Wing · Video Replay Ready',
    entryBadge: 'Daily',
    entryLabel: 'Pro Clinics',
    scheduleInfo: '60 Min · 1–4 Players',
    image: MEDIA_ASSETS.gearOverhead,
    ctaLabel: 'BOOK CLINIC',
  },
];

export interface JoinStepItem {
  number: string;
  kicker: string;
  title: string;
  description: string;
  timingLabel: string;
  timingValue: string;
  includedLabel: string;
  includedValue: string;
  ctaLabel: string;
  image: string;
  alt: string;
}

export const JOIN_STEPS: JoinStepItem[] = [
  {
    number: '01',
    kicker: 'Skill & Format',
    title: 'Pick your level & format',
    description:
      'Choose beginner foundations, level-matched open doubles, Americano mixers, or private wall-defense clinics.',
    timingLabel: 'Skill Tiers',
    timingValue: '4 Balanced Levels',
    includedLabel: 'Session Style',
    includedValue: 'Open or Coached',
    ctaLabel: 'Choose your format',
    image: MEDIA_ASSETS.heroPadelCobalt,
    alt: 'Padel player executing a volley on a cobalt-blue panoramic glass court',
  },
  {
    number: '02',
    kicker: 'Instant Access',
    title: 'Book a court or open slot',
    description:
      'Reserve a full panoramic court with your foursome or claim a single spot inside our curated player pool.',
    timingLabel: 'Duration',
    timingValue: '60 / 90 Min Slots',
    includedLabel: 'Entry',
    includedValue: 'Solo or Foursome',
    ctaLabel: 'Reserve an open slot',
    image: MEDIA_ASSETS.courtPanoramic,
    alt: 'Frameless indoor panoramic glass padel courts prepared for match bookings',
  },
  {
    number: '03',
    kicker: 'Gear Onsite',
    title: 'Grab loaner rackets & balls',
    description:
      'Check in 15 minutes early for fresh pressurized balls, carbon demo rackets, grip wraps, and court warmup.',
    timingLabel: 'Check-In',
    timingValue: '15 Min Early',
    includedLabel: 'Equipment',
    includedValue: 'Carbon Rackets & Balls',
    ctaLabel: 'Book with club gear',
    image: MEDIA_ASSETS.gearOverhead,
    alt: 'Perforated carbon padel rackets and fresh yellow balls arranged on blue court turf',
  },
  {
    number: '04',
    kicker: 'Match & Unwind',
    title: 'Rally, rotate & unwind',
    description:
      'Play crisp 90-minute sets across blue glass courts and stay afterward for cold brew on the harbor terrace.',
    timingLabel: 'On Court',
    timingValue: '90 Min Rotations',
    includedLabel: 'Post-Match',
    includedValue: 'Harbor Terrace Bar',
    ctaLabel: 'Join next rally',
    image: MEDIA_ASSETS.sessionAmericano,
    alt: 'Four padel players competing in twilight rotating-partner doubles rallies',
  },
];

export interface WeeklyActivityHighlight {
  id: 'morning-run' | 'community-ride' | 'group-sports';
  title: string;
  schedule: string;
  summary: string;
}

export const WEEKLY_ACTIVITIES: WeeklyActivityHighlight[] = [
  {
    id: 'morning-run',
    title: 'Americano Night',
    schedule: 'Wed & Fri · 07:00 PM',
    summary: 'Rotating partner doubles ladders across four skill tiers with espresso bar socials after.',
  },
  {
    id: 'community-ride',
    title: 'Morning Open Play',
    schedule: 'Tue, Thu & Sat · 07:30 AM',
    summary: 'Drop in solo and get matched into balanced foursomes on sunlit outdoor coastal courts.',
  },
  {
    id: 'group-sports',
    title: 'Private Coaching',
    schedule: 'Daily · 06:00 AM – 09:00 PM',
    summary: 'Targeted 1-on-1 or squad clinics mastering bandeja, vibora, lob height, and double-glass defense.',
  },
];

export interface AboutContent {
  inlineImages: [
    { src: string; alt: string },
    { src: string; alt: string },
    { src: string; alt: string },
  ];
  avatars: Array<{ name: string; src: string }>;
  impactPercent: number;
  bentoMetricValue: string;
  bentoMetricLabel: string;
  impactNumbers: Array<{ value: string; label: string }>;
}

export const ABOUT_CONTENT: AboutContent = {
  inlineImages: [
    { src: MEDIA_ASSETS.gearOverhead, alt: 'Perforated carbon padel rackets and yellow balls on blue turf' },
    { src: MEDIA_ASSETS.courtPanoramic, alt: 'Indoor panoramic glass padel courts' },
    { src: MEDIA_ASSETS.courtOutdoor, alt: 'Outdoor coastal blue glass padel courts' },
  ],
  avatars: [
    { name: 'Sofia Alvarez', src: MEDIA_ASSETS.athleteSofia },
    { name: 'Devon Takahashi', src: MEDIA_ASSETS.athleteDevon },
    { name: 'Benedeta Chan', src: MEDIA_ASSETS.athleteBenedeta },
    { name: 'Camille Laurent', src: MEDIA_ASSETS.athleteCamille },
  ],
  impactPercent: 94,
  bentoMetricValue: '12',
  bentoMetricLabel: 'Panoramic Glass Courts',
  impactNumbers: [
    { value: '12', label: 'Glass Courts' },
    { value: '160+', label: 'Monthly Mixers & Clinics' },
    { value: '2.4K+', label: 'Active Club Players' },
    { value: '98%', label: 'Repeat Weekly Rate' },
  ],
};

export interface WhyUsSlide {
  id: number;
  title: string;
  trophyName: string;
  subtitle: string;
  category: string;
  format: string;
  schedule: string;
  ctaLabel: string;
  image: string;
  alt: string;
}

export const WHY_US_SLIDES: WhyUsSlide[] = [
  {
    id: 1,
    title: 'Friday Americano Open',
    trophyName: 'The Glass Cup',
    subtitle: 'High-tempo rotating-partner ladder under floodlights, seeded across four balanced skill tiers into a center-court final.',
    category: 'Monthly Series · 16 Pairs',
    format: '24-Pt Rotating Rounds',
    schedule: 'First Friday · 07:00 PM',
    ctaLabel: 'Enter Americano',
    image: MEDIA_ASSETS.sessionAmericano,
    alt: 'Four padel players competing in a floodlit twilight Americano tournament match',
  },
  {
    id: 2,
    title: 'Cadence Coastal Cup',
    trophyName: 'The Coastal Disc',
    subtitle: 'Seasonal weekend championship across our harbor glass courts featuring knockout brackets, trophies, and deck finals.',
    category: 'Seasonal Cup · Knockout',
    format: 'Best of 3 Sets · Doubles',
    schedule: 'Quarterly · Sat & Sun',
    ctaLabel: 'Register Pair',
    image: MEDIA_ASSETS.courtOutdoor,
    alt: 'Outdoor cobalt-blue glass padel courts hosting a golden-hour coastal championship',
  },
  {
    id: 3,
    title: 'Premier Doubles League',
    trophyName: 'The Twin Pillar',
    subtitle: 'Eight-week fixed-partner league inside our panoramic indoor arena with official ratings, standings, and playoff finals.',
    category: 'League Season · Div A–C',
    format: 'Weekly Fixtures · Rankings',
    schedule: 'Tue & Thu · 06:30 PM',
    ctaLabel: 'Join League',
    image: MEDIA_ASSETS.courtPanoramic,
    alt: 'Indoor panoramic glass padel arena prepared for premier doubles league play',
  },
];

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      'The panoramic glass bounce is immaculate, booking a court takes seconds, and Friday Americano nights are the best energy in town. Cadence quickly became my second home.',
    author: 'Nadia Torres',
    role: 'Intermediate Ladder Player',
    avatar: MEDIA_ASSETS.avatarNadia,
  },
  {
    id: 2,
    quote:
      'I walked in solo having never held a padel racket. Two morning clinics later I understood double-glass defense and already had a regular Thursday foursome.',
    author: 'Benedeta Chan',
    role: 'Foundations & Social Member',
    avatar: MEDIA_ASSETS.athleteBenedeta,
  },
  {
    id: 3,
    quote:
      'Between the indoor climate-controlled arena and coastal outdoor courts, every session feels like a tournament day. The coaches dial in tiny footwork details fast.',
    author: 'Claire Moreau',
    role: 'Performance Tier Member',
    avatar: MEDIA_ASSETS.avatarClaire,
  },
];

export interface CaptainItem {
  id: number;
  name: string;
  role: string;
  image: string;
}

export const CAPTAINS: CaptainItem[] = [
  {
    id: 1,
    name: 'Elena Navarro',
    role: 'Head Padel Director',
    image: MEDIA_ASSETS.portraitCoach,
  },
  {
    id: 2,
    name: 'Marcus Lindqvist',
    role: 'Tactical & Doubles Lead',
    image: MEDIA_ASSETS.athleteMarcus,
  },
  {
    id: 3,
    name: 'Devon Takahashi',
    role: 'Overhead & Attack Coach',
    image: MEDIA_ASSETS.athleteDevon,
  },
  {
    id: 4,
    name: 'Camille Laurent',
    role: 'Foundations & Junior Lead',
    image: MEDIA_ASSETS.athleteCamille,
  },
  {
    id: 5,
    name: 'Sofia Alvarez',
    role: 'Americano & League Host',
    image: MEDIA_ASSETS.athleteSofia,
  },
];

export interface MembershipPlan {
  id: string;
  badge: string;
  cadence: string;
  proof: string;
  title: string;
  subtitle: string;
  price: string;
  period: string;
  features: string[];
  footerNote: string;
  variant: 'navy' | 'cobalt' | 'light';
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'social',
    badge: 'Essential',
    cadence: 'Flexible Plan',
    proof: 'Great for weekly casual play',
    title: 'Social',
    subtitle: 'For players dropping into weekly open doubles and building steady court chemistry.',
    price: '$79',
    period: '/ month',
    features: [
      '4 open-play credits every month',
      'Discounted off-peak court hire',
      'Loaner carbon rackets included',
      'Americano mixer entry priority',
      'Member lounge & terrace access',
    ],
    footerNote: 'Easy weekly rhythm on the glass.',
    variant: 'navy',
  },
  {
    id: 'club',
    badge: 'Most Popular',
    cadence: 'Monthly or Annual',
    proof: 'Chosen by our core ladder',
    title: 'Club',
    subtitle: 'For regular doubles players chasing competitive sets, clinics, and full mixer access.',
    price: '$149',
    period: '/ month',
    features: [
      'Unlimited Morning Open Play',
      '8 peak panoramic court credits',
      '14-day advance court booking',
      '2 coach-led group clinics monthly',
      'Full ladder & Americano access',
    ],
    footerNote: 'Built for year-round court consistency.',
    variant: 'cobalt',
  },
  {
    id: 'pro',
    badge: 'Premium',
    cadence: 'All-Access',
    proof: 'For tournament-ready pairs',
    title: 'Performance',
    subtitle: 'For dedicated competitors focused on overhead technique, match video, and league play.',
    price: '$249',
    period: '/ month',
    features: [
      'Unlimited indoor & outdoor courts',
      '2 private 1-on-1 coaching sessions',
      'Match replay & wall-tactic review',
      'Free tournament & bracket entries',
      'Fresh ball tube every booking',
    ],
    footerNote: 'Sharpen every lob, bandeja, and volley.',
    variant: 'light',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'book',
    question: 'How do I book a padel court or join an open match?',
    answer:
      'Click any Book Court or session button on this page, enter your name and email, and choose whether to reserve a full court for four or join an open level-matched doubles slot.',
  },
  {
    id: 'beginner',
    question: 'Can complete beginners play without a partner?',
    answer:
      'Yes. Padel is fast to pick up and super social. Book a solo spot in Morning Open Play or our Foundations Clinic and we will pair you with players at a matching pace.',
  },
  {
    id: 'equipment',
    question: 'Do I need to bring my own padel racket and balls?',
    answer:
      'No gear required for your first visit. We stock demo carbon-fiber padel rackets and fresh pressurized padel ball tubes at reception for every court reservation.',
  },
  {
    id: 'levels',
    question: 'How are skill levels matched for Americano and open play?',
    answer:
      'Players are grouped into Foundations, Intermediate, Upper-Intermediate, and Advanced courts based on a quick coach rating so every rally stays balanced and fun.',
  },
  {
    id: 'hours',
    question: 'What are your indoor and outdoor court hours?',
    answer:
      'All twelve panoramic glass courts operate daily from 06:00 AM to 10:30 PM, with climate-controlled indoor courts open year-round and floodlit coastal courts after dusk.',
  },
  {
    id: 'cancellation',
    question: 'What is the cancellation and rescheduling policy?',
    answer:
      'Court reservations and open-play spots can be rescheduled or canceled free of charge up to 12 hours before match time.',
  },
];

// Preserved types for backwards compatibility across utility tests
export type ProgramCategory = 'knockout' | 'league';
export interface ProgramItem {
  id: number;
  category: ProgramCategory;
  coachHeadline: string;
  formatDetails: string;
  venueLabel: string;
  partnerTitle: string;
  location: string;
  entryPrice: string;
  entryLabel: string;
  bracketInfo: string;
  image: string;
  ctaLabel: string;
}
export const UPCOMING_PROGRAMS: ProgramItem[] = [];
