export const MEDIA_ASSETS = {
  heroCourt: '/images/hero_basketball_court_1797380397572.webp',
  clayCourt: '/images/benefit_tennis_clay_1797380398768.webp',
  greenCourt: '/images/program_tennis_green_1797380399186.webp',
  hoopSky: '/images/features_basketball_hoop_1797380399197.webp',
  racketSky: '/images/testimonial_tennis_sky_1797380400868.webp',
  eventAthletics: '/images/event_popup_athletics_1797380401036.webp',
  coastalRun: '/src/assets/images/seawall_coastal_run_1797568033986.jpg',
  futsalTurf: '/src/assets/images/metro_futsal_turf_1797568034746.jpg',
} as const;

export interface BenefitTopic {
  id: string;
  label: string;
  title: string;
  description: string;
  highlightMetric: string;
}

export const BENEFIT_TOPICS: BenefitTopic[] = [
  {
    id: 'eating',
    label: 'Eating After the Game',
    title: 'Post-Match Recovery & Nutrition',
    description:
      'Balanced recovery meals and hydration timing tailored to match intensity, helping players rebuild glycogen within 45 minutes.',
    highlightMetric: '45 min recovery window',
  },
  {
    id: 'jersey',
    label: 'Game Jersey',
    title: 'Custom Breathable Match Kits',
    description:
      'Lightweight moisture-wicking court uniforms engineered for unrestricted shoulder rotation and team identity.',
    highlightMetric: '135 GSM micro-mesh',
  },
];

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
  detail: string;
}

export const BENEFIT_ACCORDION: AccordionItem[] = [
  {
    id: 'connections',
    title: 'Connections',
    content:
      'Built to connect — with people, purpose, and the momentum that moves you forward.',
    detail: 'Weekly partner matching across 14 local courts and club leagues.',
  },
  {
    id: 'sport-package',
    title: 'Sport Package',
    content:
      'Curated seasonal gear drops, court reservations, and guided performance check-ins bundled in one flexible pass.',
    detail: 'Includes 8 court hours, match jersey, and telemetry review.',
  },
];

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

export const UPCOMING_PROGRAMS: ProgramItem[] = [
  {
    id: 1,
    category: 'knockout',
    coachHeadline: 'Best-of-three singles elimination with live digital line calls.',
    formatDetails: "UTR Verified Brackets · Men's & Women's Open",
    venueLabel: 'Tennis · Singles',
    partnerTitle: 'Metro Clay Singles Open',
    location: 'Baseline Club · San Diego, US',
    entryPrice: '$45',
    entryLabel: 'Entry Ticket',
    bracketInfo: '64 Players · Elimination',
    image: MEDIA_ASSETS.clayCourt,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 2,
    category: 'league',
    coachHeadline: 'Six-week 3x3 hardwood conference with shot-clock officiating.',
    formatDetails: 'FIBA Certified Refs · Team & Free-Agent Pools',
    venueLabel: 'Basketball · 3x3',
    partnerTitle: 'Harbor Rim 3x3 Circuit',
    location: 'Harbor Pier · Los Angeles, US',
    entryPrice: '$60',
    entryLabel: 'Entry Ticket',
    bracketInfo: '32 Squads · Round Robin',
    image: MEDIA_ASSETS.heroCourt,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 3,
    category: 'knockout',
    coachHeadline: 'Mixed doubles knockout series under twilight stadium lights.',
    formatDetails: 'Certified Umpires · Match Telemetry Included',
    venueLabel: 'Tennis · Doubles',
    partnerTitle: 'Emerald Court Masters',
    location: 'Chemistry Club · New York, US',
    entryPrice: '$55',
    entryLabel: 'Entry Ticket',
    bracketInfo: '48 Pairs · Elimination',
    image: MEDIA_ASSETS.greenCourt,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 4,
    category: 'league',
    coachHeadline: 'Timed coastal relay stages with live chip splits and pacers.',
    formatDetails: 'Chip Timing · 4-Leg Team & Solo Divisions',
    venueLabel: 'Running · 10K Relay',
    partnerTitle: 'Seawall Coastal Classic',
    location: 'Balboa Loop · San Diego, US',
    entryPrice: '$35',
    entryLabel: 'Entry Ticket',
    bracketInfo: '120 Runners · Time Trial',
    image: MEDIA_ASSETS.coastalRun,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 5,
    category: 'knockout',
    coachHeadline: 'Fast-paced 5v5 small-sided turf knockout under evening floodlights.',
    formatDetails: 'Turf Pro Rules · Keeper & Striker Awards',
    venueLabel: 'Futsal · 5v5 Turf',
    partnerTitle: 'Metro Turf World Series',
    location: 'Brooklyn Turf · New York, US',
    entryPrice: '$75',
    entryLabel: 'Entry Ticket',
    bracketInfo: '24 Teams · Knockout',
    image: MEDIA_ASSETS.futsalTurf,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 6,
    category: 'league',
    coachHeadline: 'Full-court twilight shooting and skills ladder across eight weeks.',
    formatDetails: 'Verified Stats · Weekly Playoff Seeding',
    venueLabel: 'Basketball · 5v5',
    partnerTitle: 'Skycourt Hoop League',
    location: 'West Loop · Chicago, US',
    entryPrice: '$50',
    entryLabel: 'Entry Ticket',
    bracketInfo: '16 Teams · League Play',
    image: MEDIA_ASSETS.hoopSky,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 7,
    category: 'knockout',
    coachHeadline: 'Precision serve-and-volley sprint brackets with radar tracking.',
    formatDetails: 'Ball Speed Telemetry · Instant Video Replay',
    venueLabel: 'Tennis · Sprint Cup',
    partnerTitle: 'Apex Racket Shootout',
    location: 'Open Air · Austin, US',
    entryPrice: '$40',
    entryLabel: 'Entry Ticket',
    bracketInfo: '32 Players · Elimination',
    image: MEDIA_ASSETS.racketSky,
    ctaLabel: 'Register Ticket',
  },
  {
    id: 8,
    category: 'league',
    coachHeadline: 'Multi-surface weekend club tour with seasonal ranking points.',
    formatDetails: 'Club Ranking Points · Recovery Lounge Pass',
    venueLabel: 'Tennis · Club Tour',
    partnerTitle: 'Grand Court Invitational',
    location: 'Porte d’Auteuil · Paris, FR',
    entryPrice: '$65',
    entryLabel: 'Entry Ticket',
    bracketInfo: '40 Players · League Circuit',
    image: MEDIA_ASSETS.eventAthletics,
    ctaLabel: 'Register Ticket',
  },
];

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
    name: 'Running',
    coachHeadline: 'Sunrise pace groups, tempo intervals, and scenic weekend distance loops.',
    formatDetails: 'All Pace Levels · Community Pacers & Guided Warmups',
    venueLabel: 'Running · Road & Track',
    partnerTitle: 'Cadence Run Crew',
    location: 'Waterfront Loop · Weekly Schedule',
    entryBadge: 'Weekly',
    entryLabel: 'Pace Groups',
    scheduleInfo: '5K · 10K · Tempo Sessions',
    image: MEDIA_ASSETS.coastalRun,
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 2,
    name: 'Cycling',
    coachHeadline: 'Social no-drop pelotons and cadence-matched climbs with coffee stops.',
    formatDetails: 'Road & Gravel Groups · Guided Draft Formations',
    venueLabel: 'Cycling · City & Coast',
    partnerTitle: 'Cadence Peloton',
    location: 'Coastal Greenway · Morning Rides',
    entryBadge: 'Weekly',
    entryLabel: 'Group Rides',
    scheduleInfo: '30K · 60K · Coffee Cruise',
    image: '/src/assets/images/nyc_track_sprint_1797570990959.jpg',
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 3,
    name: 'Badminton',
    coachHeadline: 'Fast-paced doubles rotations, footwork drills, and friendly ladder matches.',
    formatDetails: 'Indoor Courts · Shuttlecocks & Rotation Boards Included',
    venueLabel: 'Badminton · Indoor Court',
    partnerTitle: 'Rally Shuttle Club',
    location: 'Eastside Sports Hall · Evening Play',
    entryBadge: 'Open',
    entryLabel: 'Court Rotation',
    scheduleInfo: 'Singles & Doubles · All Levels',
    image: MEDIA_ASSETS.greenCourt,
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 4,
    name: 'Basketball',
    coachHeadline: 'Full-court runs and 3×3 hardwood conferences with structured rotations.',
    formatDetails: 'Outdoor & Indoor Hoops · Team & Free-Agent Pools',
    venueLabel: 'Basketball · 3×3 & 5v5',
    partnerTitle: 'Harbor Rim Crew',
    location: 'Harbor Pier Courts · Twilight Runs',
    entryBadge: 'Weekly',
    entryLabel: 'Open Runs',
    scheduleInfo: '3×3 Brackets · Pickup Sessions',
    image: MEDIA_ASSETS.hoopSky,
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 5,
    name: 'Football',
    coachHeadline: 'High-tempo 5v5 and 7v7 evening turf matches built for team chemistry.',
    formatDetails: 'Floodlit Turf Pitches · Balanced Squad Mixing',
    venueLabel: 'Football · Small-Sided Turf',
    partnerTitle: 'Metro Turf Collective',
    location: 'Emerald Urban Pitch · Night Sessions',
    entryBadge: 'Weekly',
    entryLabel: 'Turf Nights',
    scheduleInfo: '5v5 & 7v7 · Open Registration',
    image: MEDIA_ASSETS.futsalTurf,
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 6,
    name: 'Tennis',
    coachHeadline: 'Baseline rallies, match-play ladders, and technique clinics on clay & hardcourt.',
    formatDetails: 'Level-Matched Partners · Morning & Twilight Courts',
    venueLabel: 'Tennis · Singles & Doubles',
    partnerTitle: 'Baseline Tennis Club',
    location: 'Club Clay Courts · Open Sessions',
    entryBadge: 'Weekly',
    entryLabel: 'Court Ladder',
    scheduleInfo: 'Rally Clinics · Social Sets',
    image: MEDIA_ASSETS.clayCourt,
    ctaLabel: 'EXPLORE SPORTS',
  },
  {
    id: 7,
    name: 'Poundfit',
    coachHeadline: 'High-energy rhythm conditioning combining cardio beats, core work, and movement.',
    formatDetails: 'Ripstix Provided · Outdoor Deck & Studio Sessions',
    venueLabel: 'Poundfit · Rhythm Conditioning',
    partnerTitle: 'Cadence Beat Studio',
    location: 'Open-Air Pavilion · Group Sessions',
    entryBadge: 'Weekly',
    entryLabel: 'Group Class',
    scheduleInfo: '45 Min · Full-Body Cardio',
    image: MEDIA_ASSETS.eventAthletics,
    ctaLabel: 'EXPLORE SPORTS',
  },
];

export interface ActivityChannel {
  id: 'morning-run' | 'community-ride' | 'group-sports';
  label: string;
  calories: number;
  totalCalories: string;
  percentLabel: string;
  summary: string;
  points: number[];
}

export const ACTIVITY_CHANNELS: ActivityChannel[] = [
  {
    id: 'morning-run',
    label: 'Morning Run',
    calories: 386,
    totalCalories: '2.780',
    percentLabel: '87%',
    summary: "There's always something happening at Cadence.",
    points: [32, 38, 28, 44, 52, 41, 63, 72],
  },
  {
    id: 'community-ride',
    label: 'Community Ride',
    calories: 420,
    totalCalories: '3.140',
    percentLabel: '92%',
    summary: 'Social group pace across waterfront loops',
    points: [24, 42, 48, 55, 49, 68, 76, 84],
  },
  {
    id: 'group-sports',
    label: 'Group Sports Sessions',
    calories: 249,
    totalCalories: '2.950',
    percentLabel: '89%',
    summary: 'Weekly pickup courts, drills, and team play',
    points: [28, 35, 46, 40, 62, 58, 70, 79],
  },
];

export interface FeaturePillar {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  defaultChannel: 'morning-run' | 'community-ride' | 'group-sports';
  percentOffset: number;
  calorieBonus: number;
  summary: string;
  curveBias: number[];
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'morning-run',
    title: 'Morning Run',
    subtitle: "Make movement part of your lifestyle. There's always something happening at Cadence.",
    detail: 'Weekly Community Activity',
    defaultChannel: 'morning-run',
    percentOffset: 0,
    calorieBonus: 0,
    summary: '',
    curveBias: [0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'community-ride',
    title: 'Community Ride',
    subtitle: "Make movement part of your lifestyle. There's always something happening at Cadence.",
    detail: 'Weekly Community Activity',
    defaultChannel: 'community-ride',
    percentOffset: 4,
    calorieBonus: 480,
    summary: 'Weekend peloton & coffee social ride',
    curveBias: [1, -8, 0, 1, 16, 4, 5, 6],
  },
  {
    id: 'group-sports',
    title: 'Group Sports Sessions',
    subtitle: "Make movement part of your lifestyle. There's always something happening at Cadence.",
    detail: 'Weekly Community Activity',
    defaultChannel: 'group-sports',
    percentOffset: 4,
    calorieBonus: 290,
    summary: 'Basketball, tennis & turf pickup nights',
    curveBias: [10, 17, 1, 24, -2, 16, 1, 7],
  },
];

export interface CurrentEventItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  spotsLeft: number;
  tags: [string, string, string];
  image: string;
  imageAlt: string;
  description: string;
}

export const CURRENT_EVENTS: CurrentEventItem[] = [
  {
    id: 'pacific-clay-tennis-collective',
    title: 'Pacific Clay Tennis Collective',
    subtitle: 'Pacific Clay Open Championship',
    date: 'May 14 — June 08, 2026',
    location: 'San Diego Clay Grounds',
    spotsLeft: 18,
    tags: ['Annual Singles', 'Doubles Ladder', 'Club Finals'],
    image: MEDIA_ASSETS.clayCourt,
    imageAlt: 'Tennis balls resting on red clay court baseline',
    description:
      'Annual clay-court championship uniting singles contenders, mixed doubles brackets, and weekend club qualifiers.',
  },
  {
    id: 'harbor-rim-basketball-crew',
    title: 'Harbor Rim Basketball Crew',
    subtitle: 'Tri–Harbor 3x3 Grand Cup',
    date: 'June 18 — June 24, 2026',
    location: 'Harbor Pier Courts',
    spotsLeft: 12,
    tags: ['3x3 Bracket', 'Twilight Heats', 'Live Officiating'],
    image: MEDIA_ASSETS.heroCourt,
    imageAlt: 'Basketball resting on vivid blue outdoor court',
    description:
      'High-tempo tri-harbor 3x3 tournament circuit featuring twilight pool play, shot-clock brackets, and finals night.',
  },
  {
    id: 'seawall-coastal-run-club',
    title: 'Seawall Coastal Run Club',
    subtitle: 'Coastal 10K Relay Classic',
    date: 'July 11, 2026',
    location: 'Balboa Coastal Loop',
    spotsLeft: 24,
    tags: ['10K Relay', 'Pacers & Splits', 'Recovery Lounge'],
    image: MEDIA_ASSETS.coastalRun,
    imageAlt: 'Distance runners striding along sunlit ocean seawall promenade',
    description:
      'Triennial coastal team relay combining timed 10K stages, pace-group splits, and post-race recovery sessions.',
  },
  {
    id: 'metro-futsal-turf-society',
    title: 'Metro Futsal & Turf Society',
    subtitle: 'Metro Turf World Series',
    date: 'August 02 — August 09, 2026',
    location: 'Brooklyn Metro Turf',
    spotsLeft: 16,
    tags: ['5v5 Turf Cup', 'Knockout Stage', 'Community Social'],
    image: MEDIA_ASSETS.futsalTurf,
    imageAlt: 'Futsal ball and turf cleats on emerald urban pitch under twilight lights',
    description:
      'Quinquennial citywide small-sided turf series uniting neighborhood squads across knockout rounds and evening socials.',
  },
];

export interface TestimonialItem {
  id: number;
  quote: string;
  rating: number;
  author: string;
  role: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 5,
    quote:
      'Our entire studio crew joined Sport x Game Day and stayed for the post-match recovery clinic. It feels like a modern athletic club without the pretension.',
    rating: 4.7,
    author: 'Sofia Alvarez',
    role: 'Creative Producer · Austin',
    avatar: '/src/assets/images/athlete_sofia_alvarez_1797566233200.jpg',
  },
  {
    id: 1,
    quote:
      "The activity tracker keeps me on track, and the community pushes me to keep going. It's the perfect mix of fun and fitness.",
    rating: 4.5,
    author: 'Benedeta Chan',
    role: 'Community Member · Hangzhou',
    avatar: '/src/assets/images/athlete_benedeta_chan_1797566232826.jpg',
  },
  {
    id: 2,
    quote:
      'Joining the weekend doubles ladder turned solo morning drills into my favorite two hours of the week. My serve consistency jumped within a month.',
    rating: 5.0,
    author: 'Marcus Lindqvist',
    role: 'Product Designer · Stockholm',
    avatar: '/src/assets/images/athlete_marcus_lindqvist_1797566233780.jpg',
  },
  {
    id: 3,
    quote:
      'Every coach gives actionable cues instead of generic hype. Seeing my walking and court recovery splits side by side changed how I pace tournaments.',
    rating: 4.8,
    author: 'Camille Laurent',
    role: 'Club Runner · Paris',
    avatar: '/src/assets/images/athlete_camille_laurent_1797566235214.jpg',
  },
  {
    id: 4,
    quote:
      'The single-session biomechanics review fixed a shoulder hitch I had carried for three seasons. Clean booking, punctual trainers, zero friction.',
    rating: 4.9,
    author: 'Devon Takahashi',
    role: 'Architect · San Diego',
    avatar: '/src/assets/images/athlete_devon_takahashi_1797566233651.jpg',
  },
];

export const TOTAL_TESTIMONIALS_DISPLAY = 20;

export interface AboutContent {
  kicker: string;
  heroImage: string;
  heroImageAlt: string;
  leftStatValue: string;
  leftStatCaption: string;
  centerStatLabel: string;
  centerStatValue: string;
  centerQuote: string;
  avatars: Array<{ name: string; src: string }>;
  limeStatLabel: string;
  limeStatValue: string;
  limeStatCaption: string;
  darkBarLabel: string;
  darkBarValue: string;
}

export const ABOUT_CONTENT: AboutContent = {
  kicker: 'About Us',
  heroImage: '/src/assets/images/athlete_devon_takahashi_1797566233651.jpg',
  heroImageAlt: 'Cadence athlete outdoors on a sunlit New York court under clear blue sky',
  leftStatValue: '140+',
  leftStatCaption: 'Weekly pickup games, ladders, and community sessions across New York.',
  centerStatLabel: 'Commitment to active play',
  centerStatValue: '100%',
  centerQuote:
    'Joining Cadence turned our solo evening workouts into New York’s most welcoming multi-sport crew. Always sharp, social, and consistent.',
  avatars: [
    {
      name: 'Sofia Alvarez',
      src: '/src/assets/images/athlete_sofia_alvarez_1797566233200.jpg',
    },
    {
      name: 'Devon Takahashi',
      src: '/src/assets/images/athlete_devon_takahashi_1797566233651.jpg',
    },
    {
      name: 'Benedeta Chan',
      src: '/src/assets/images/athlete_benedeta_chan_1797566232826.jpg',
    },
    {
      name: 'Camille Laurent',
      src: '/src/assets/images/athlete_camille_laurent_1797566235214.jpg',
    },
  ],
  limeStatLabel: 'Active Members',
  limeStatValue: '18k+',
  limeStatCaption:
    'Athletes training monthly across basketball, tennis, running, and futsal clubs.',
  darkBarLabel: 'NYC Courts & Hubs',
  darkBarValue: '20+',
};
