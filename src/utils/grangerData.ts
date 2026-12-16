export const MEDIA_ASSETS = {
  heroCourt: '/src/assets/images/hero_basketball_court_1797380397572.jpg',
  clayCourt: '/src/assets/images/benefit_tennis_clay_1797380398768.jpg',
  greenCourt: '/src/assets/images/program_tennis_green_1797380399186.jpg',
  hoopSky: '/src/assets/images/features_basketball_hoop_1797380399197.jpg',
  racketSky: '/src/assets/images/testimonial_tennis_sky_1797380400868.jpg',
  eventAthletics: '/src/assets/images/event_popup_athletics_1797380401036.jpg',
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

export type ProgramCategory = 'virtual' | 'tournaments';

export interface ProgramItem {
  id: number;
  category: ProgramCategory;
  coachHeadline: string;
  venueLabel: string;
  partnerTitle: string;
  location: string;
  totalMembers: string;
  activeMembers: string;
  image: string;
  urlLabel: string;
}

export const UPCOMING_PROGRAMS: ProgramItem[] = [
  {
    id: 1,
    category: 'virtual',
    coachHeadline: 'The coach experts and simple software for better sportainment.',
    venueLabel: 'Sportcenter',
    partnerTitle: 'Chemistry Sports Partner',
    location: 'New York, US',
    totalMembers: '2.88k',
    activeMembers: '1.20k',
    image: MEDIA_ASSETS.greenCourt,
    urlLabel: 'cadence.com',
  },
  {
    id: 2,
    category: 'tournaments',
    coachHeadline: 'Structured ladder brackets with real-time court analytics.',
    venueLabel: 'Baseline Club',
    partnerTitle: 'Pacific Clay Collective',
    location: 'San Diego, US',
    totalMembers: '3.42k',
    activeMembers: '1.85k',
    image: MEDIA_ASSETS.clayCourt,
    urlLabel: 'cadence.com/ladder',
  },
  {
    id: 3,
    category: 'virtual',
    coachHeadline: 'Guided sprint and agility blocks tracked directly from your wrist.',
    venueLabel: 'Skycourt',
    partnerTitle: 'Metro Hardwood League',
    location: 'Chicago, US',
    totalMembers: '1.94k',
    activeMembers: '940',
    image: MEDIA_ASSETS.heroCourt,
    urlLabel: 'cadence.com/sprint',
  },
  {
    id: 4,
    category: 'tournaments',
    coachHeadline: 'Weekend doubles showcases led by certified tour strategists.',
    venueLabel: 'Court 04',
    partnerTitle: 'Seine Athletic Club',
    location: 'Paris, France',
    totalMembers: '2.15k',
    activeMembers: '1.12k',
    image: MEDIA_ASSETS.eventAthletics,
    urlLabel: 'cadence.com/paris',
  },
  {
    id: 5,
    category: 'virtual',
    coachHeadline: 'Daily shot-consistency challenges built for off-court progression.',
    venueLabel: 'Open Air',
    partnerTitle: 'Apex Racket Lab',
    location: 'Austin, US',
    totalMembers: '2.60k',
    activeMembers: '1.41k',
    image: MEDIA_ASSETS.racketSky,
    urlLabel: 'cadence.com/lab',
  },
  {
    id: 6,
    category: 'tournaments',
    coachHeadline: 'Three-on-three twilight streetball circuits with live officiating.',
    venueLabel: 'Harbor Rim',
    partnerTitle: 'West Coast Hoops',
    location: 'Los Angeles, US',
    totalMembers: '4.10k',
    activeMembers: '2.30k',
    image: MEDIA_ASSETS.hoopSky,
    urlLabel: 'cadence.com/hoops',
  },
  {
    id: 7,
    category: 'virtual',
    coachHeadline: 'Adaptive conditioning blocks calibrated to your recovery score.',
    venueLabel: 'Studio Nine',
    partnerTitle: 'Endurance Guild',
    location: 'Seattle, US',
    totalMembers: '1.78k',
    activeMembers: '890',
    image: MEDIA_ASSETS.clayCourt,
    urlLabel: 'cadence.com/endure',
  },
  {
    id: 8,
    category: 'tournaments',
    coachHeadline: 'Seasonal mixed-sport relays uniting local crews and trainers.',
    venueLabel: 'Grand Court',
    partnerTitle: 'Cadence Championship',
    location: 'Boston, US',
    totalMembers: '3.95k',
    activeMembers: '2.05k',
    image: MEDIA_ASSETS.greenCourt,
    urlLabel: 'cadence.com/finals',
  },
];

export interface ActivityChannel {
  id: 'walking' | 'running' | 'workout';
  label: string;
  calories: number;
  totalCalories: string;
  percentLabel: string;
  summary: string;
  points: number[];
}

export const ACTIVITY_CHANNELS: ActivityChannel[] = [
  {
    id: 'walking',
    label: 'Walking',
    calories: 127,
    totalCalories: '2.780',
    percentLabel: '87%',
    summary: 'You improved overall well-being',
    points: [32, 38, 28, 44, 52, 41, 63, 72],
  },
  {
    id: 'running',
    label: 'Running',
    calories: 386,
    totalCalories: '3.140',
    percentLabel: '92%',
    summary: 'Peak aerobic pace across 5 sessions',
    points: [24, 42, 48, 55, 49, 68, 76, 84],
  },
  {
    id: 'workout',
    label: 'Workout',
    calories: 249,
    totalCalories: '2.950',
    percentLabel: '89%',
    summary: 'Consistent strength & court agility',
    points: [28, 35, 46, 40, 62, 58, 70, 79],
  },
];

export interface FeaturePillar {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  defaultChannel: 'walking' | 'running' | 'workout';
  percentOffset: number;
  calorieBonus: number;
  summary: string;
  curveBias: number[];
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'telemetry',
    title: 'Court Telemetry',
    subtitle: 'Record activities to boost your performance.',
    detail: 'Guided Coaching Engine',
    defaultChannel: 'walking',
    percentOffset: 0,
    calorieBonus: 0,
    summary: '',
    curveBias: [0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'milestones',
    title: 'Streak Milestones',
    subtitle: 'Earn court credits for every three consecutive sessions.',
    detail: 'Verified Weekly Streaks',
    defaultChannel: 'running',
    percentOffset: 4,
    calorieBonus: 480,
    summary: '3 consecutive court sessions unlocked',
    curveBias: [1, -8, 0, 1, 16, 4, 5, 6],
  },
  {
    id: 'apparel',
    title: 'Match Apparel',
    subtitle: 'Sync kit sizing & seasonal gear drops automatically.',
    detail: 'Member Kit Priority',
    defaultChannel: 'workout',
    percentOffset: 4,
    calorieBonus: 290,
    summary: 'Kit airflow & thermal pacing active',
    curveBias: [10, 17, 1, 24, -2, 16, 1, 7],
  },
];

export interface CurrentEventItem {
  id: string;
  title: string;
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
    id: 'online-fitness-challenge',
    title: 'Online Fitness Challenge',
    date: 'May 12 — June 08, 2026',
    location: 'Remote & Partner Courts',
    spotsLeft: 34,
    tags: ['Live Leaderboard', 'Daily Splits', 'Coach Feedback'],
    image: MEDIA_ASSETS.hoopSky,
    imageAlt: 'Sunlit outdoor basketball hoop against clear sky',
    description:
      'Four-week progressive conditioning circuit combining court drills, aerobic intervals, and verified weekly check-ins.',
  },
  {
    id: 'youth-sports-camp',
    title: 'Youth Sports Camp — 20yo',
    date: 'June 16 — June 22, 2026',
    location: 'San Diego Athletic Grounds',
    spotsLeft: 12,
    tags: ['Coach & Trainer', 'Solid Community', 'Team Uniform'],
    image: MEDIA_ASSETS.eventAthletics,
    imageAlt: 'Athlete sitting on green tennis court with racket and tennis balls',
    description:
      'Intensive multi-court development week built for emerging athletes up to age 20, featuring footwork clinics and match play.',
  },
  {
    id: 'obstacle-course-race',
    title: 'Obstacle Course Race',
    date: 'July 04, 2026',
    location: 'Balboa Park Stadium',
    spotsLeft: 19,
    tags: ['Timed Heats', 'Team Relays', 'Recovery Lounge'],
    image: MEDIA_ASSETS.clayCourt,
    imageAlt: 'Tennis balls resting on red clay court baseline',
    description:
      'High-tempo 6km outdoor agility race mixing sprint transitions, lateral hurdles, and team relay checkpoints.',
  },
  {
    id: 'sport-game-day',
    title: 'Sport x Game Day',
    date: 'July 19, 2026',
    location: 'Brooklyn Pier Courts',
    spotsLeft: 8,
    tags: ['3v3 Hoops', 'Mixed Doubles', 'Post-Game Social'],
    image: MEDIA_ASSETS.heroCourt,
    imageAlt: 'Basketball resting on vivid blue outdoor court',
    description:
      'Full-day community festival uniting pick-up basketball tournaments, doubles clinics, and live court-side music.',
  },
  {
    id: 'trainer-meet-greet',
    title: 'Trainer Meet & Greet',
    date: 'August 02, 2026',
    location: 'Paris — Porte d’Auteuil',
    spotsLeft: 25,
    tags: ['1-on-1 Assessment', 'Biomechanics', 'Gear Fitting'],
    image: MEDIA_ASSETS.greenCourt,
    imageAlt: 'Tennis racket and balls on green court with shadows',
    description:
      'Open-court evening session where members test racket balance, review movement mechanics, and set quarterly goals.',
  },
];

export interface TestimonialItem {
  id: number;
  quote: string;
  rating: number;
  author: string;
  role: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "The activity tracker keeps me on track, and the community pushes me to keep going. It's the perfect mix of fun and fitness.",
    rating: 4.5,
    author: 'Benedeta Chan',
    role: 'Community Member · Hangzhou',
  },
  {
    id: 2,
    quote:
      'Joining the weekend doubles ladder turned solo morning drills into my favorite two hours of the week. My serve consistency jumped within a month.',
    rating: 5.0,
    author: 'Marcus Lindqvist',
    role: 'Product Designer · Stockholm',
  },
  {
    id: 3,
    quote:
      'Every coach gives actionable cues instead of generic hype. Seeing my walking and court recovery splits side by side changed how I pace tournaments.',
    rating: 4.8,
    author: 'Camille Laurent',
    role: 'Club Runner · Paris',
  },
  {
    id: 4,
    quote:
      'The single-session biomechanics review fixed a shoulder hitch I had carried for three seasons. Clean booking, punctual trainers, zero friction.',
    rating: 4.9,
    author: 'Devon Takahashi',
    role: 'Architect · San Diego',
  },
  {
    id: 5,
    quote:
      'Our entire studio crew joined Sport x Game Day and stayed for the post-match recovery clinic. It feels like a modern athletic club without the pretension.',
    rating: 4.7,
    author: 'Sofia Alvarez',
    role: 'Creative Producer · Austin',
  },
];

export const TOTAL_TESTIMONIALS_DISPLAY = 20;
