import {
  BookingSelection,
  EveningActivity,
  EveningLook,
  GameGuide,
  ScheduleEvent,
  Venue,
} from '../types';

export const splashBackground = require('./../assets/splash-background.png');
export const casinoMapImage = require('./../assets/casino-map.png');
export const parkingCarImage = require('./../assets/parking-car-cutout.png');
export const parkingPhotoImage = require('./../assets/parking-photo-demo.png');

export const onboardingSlides = [
  {
    id: 'plan',
    image: require('./../assets/onboarding-plan.png'),
    title: 'Plan Your Casino Evening',
    description:
      'Discover upcoming events, explore daily schedules, and see everything happening throughout the casino in one place.',
  },
  {
    id: 'book',
    image: require('./../assets/onboarding-book.png'),
    title: 'Explore & Book',
    description:
      'Navigate the casino map, discover restaurants, lounges, spa and entertainment venues, and book your preferred experiences.',
  },
  {
    id: 'build',
    image: require('./../assets/onboarding-build.png'),
    title: 'Build Your Perfect Night',
    description:
      'Create a personal evening timeline, add events and reservations, set reminders, and keep every plan organized.',
  },
  {
    id: 'ready',
    image: require('./../assets/onboarding-ready.png'),
    title: 'Everything You Need for the Night',
    description:
      'Save your parking spot, prepare with a personal checklist, choose your evening look, and explore guides to popular casino games.',
  },
] as const;

export const weekDays = [
  {label: 'Mon', day: '10'},
  {label: 'Tue', day: '11'},
  {label: 'Wed', day: '12'},
  {label: 'Thu', day: '13'},
  {label: 'Fri', day: '14', active: true},
  {label: 'Sat', day: '15'},
  {label: 'Sun', day: '16'},
];

export const events: ScheduleEvent[] = [
  {
    id: 'golden-casino-night',
    title: 'Golden Casino Night',
    shortDescription: 'An elegant evening of dining, live entertainment, and casino experiences.',
    fullDescription:
      'Step into a sophisticated casino evening combining live entertainment, dining, social experiences, and special activities across the venue. Follow the full program or choose the moments that fit your own evening.',
    location: 'Grand Ballroom, Level 2',
    venue: 'Grand Palace Casino & Resort',
    level: 'Level 2',
    date: 'August 14, 2026',
    dateLabel: 'Aug 14',
    time: '20:00',
    dressCode: 'Black Tie',
    image: require('./../assets/event-golden-casino-night.png'),
    stops: [
      {id: 'welcome-cocktail', time: '18:00', title: 'Welcome Cocktail', location: 'Grand Lobby', reminderOptions: [15, 30, 60]},
      {id: 'live-piano-session', time: '18:45', title: 'Live Piano Session', location: 'Salon Royale', reminderOptions: [15, 30, 60]},
      {id: 'signature-dinner', time: '19:30', title: 'Signature Dinner', location: 'Signature Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'main-stage-performance', time: '21:00', title: 'Main Stage Performance', location: 'Main Stage Hall', reminderOptions: [15, 30, 60]},
      {id: 'casino-floor-experience', time: '22:30', title: 'Casino Floor Experience', location: 'Main Casino Floor', reminderOptions: [15, 30, 60]},
      {id: 'late-night-dj-set', time: '23:30', title: 'Late Night DJ Set', location: 'Noir Lounge', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'live-music-weekend',
    title: 'Live Music Weekend',
    shortDescription: 'A full evening of live performances across the casino.',
    fullDescription:
      'Discover a night dedicated to live music, with performances taking place across several casino spaces. From relaxed lounge sessions to the main stage show, the program gradually builds toward a lively late-night finale.',
    location: 'Salon Royale',
    venue: 'Grand Palace Casino',
    level: 'Level 1',
    date: 'August 15, 2026',
    dateLabel: 'Aug 15',
    time: '19:30',
    dressCode: 'Evening Chic',
    image: require('./../assets/event-live-music-weekend.png'),
    stops: [
      {id: 'acoustic-welcome', time: '18:30', title: 'Acoustic Welcome Session', location: 'Grand Lobby', reminderOptions: [15, 30, 60]},
      {id: 'piano-cocktails', time: '19:30', title: 'Piano & Cocktails', location: 'Salon Royale', reminderOptions: [15, 30, 60]},
      {id: 'jazz-lounge', time: '20:30', title: 'Jazz Lounge', location: 'Noir Lounge', reminderOptions: [15, 30, 60]},
      {id: 'live-band', time: '21:30', title: 'Live Band Performance', location: 'Main Stage Hall', reminderOptions: [15, 30, 60]},
      {id: 'main-stage-show', time: '22:45', title: 'Main Stage Show', location: 'Grand Theatre', reminderOptions: [15, 30, 60]},
      {id: 'dj-afterparty', time: '00:00', title: 'DJ Afterparty', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'summer-terrace-evening',
    title: 'Summer Terrace Evening',
    shortDescription: 'Dining, music, and entertainment under the summer evening sky.',
    fullDescription:
      'Spend a summer evening across the casino terrace, pool, restaurant, and lounge areas. The program combines relaxed outdoor experiences, seasonal dining, live entertainment, and a late-night social atmosphere.',
    location: 'Pool Terrace',
    venue: 'Grand Palace Casino',
    level: 'Outdoor Terrace',
    date: 'August 16, 2026',
    dateLabel: 'Aug 16',
    time: '17:30',
    dressCode: 'Summer Elegant',
    image: require('./../assets/event-summer-terrace-evening.png'),
    stops: [
      {id: 'terrace-welcome', time: '17:30', title: 'Terrace Welcome Drinks', location: 'Terrace', reminderOptions: [15, 30, 60]},
      {id: 'poolside-music', time: '18:30', title: 'Poolside Music Session', location: 'Pool Terrace', reminderOptions: [15, 30, 60]},
      {id: 'summer-dinner', time: '19:30', title: 'Summer Dinner', location: 'Pool Terrace Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'sunset-live', time: '21:00', title: 'Sunset Live Performance', location: 'Terrace Stage', reminderOptions: [15, 30, 60]},
      {id: 'cocktail-hour', time: '22:15', title: 'Cocktail Hour', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
      {id: 'terrace-dj', time: '23:30', title: 'Terrace DJ Session', location: 'Terrace Lounge', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'roulette-experience-night',
    title: 'Roulette Experience Night',
    shortDescription: 'An evening inspired by roulette, entertainment, and classic casino atmosphere.',
    fullDescription:
      'Discover one of the casino\'s most iconic games through a complete themed evening. Learn the basics, explore the roulette area, enjoy live entertainment, and experience the atmosphere of the casino floor throughout the night.',
    location: 'Roulette Salon',
    venue: 'Grand Palace Casino',
    level: 'Casino Floor',
    date: 'August 17, 2026',
    dateLabel: 'Aug 17',
    time: '18:45',
    dressCode: 'Classic Black',
    image: require('./../assets/event-roulette-experience-night.png'),
    stops: [
      {id: 'welcome-introduction', time: '18:00', title: 'Welcome & Introduction', location: 'Grand Lobby', reminderOptions: [15, 30, 60]},
      {id: 'roulette-basics', time: '18:45', title: 'Roulette Basics', location: 'Roulette Salon', reminderOptions: [15, 30, 60]},
      {id: 'table-demo', time: '19:30', title: 'Table Demonstration', location: 'Roulette Salon', reminderOptions: [15, 30, 60]},
      {id: 'dinner-break', time: '20:30', title: 'Dinner Break', location: 'Signature Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'floor-experience', time: '21:30', title: 'Roulette Floor Experience', location: 'Casino Floor', reminderOptions: [15, 30, 60]},
      {id: 'lounge-live', time: '23:00', title: 'Lounge & Live Music', location: 'Noir Lounge', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'dinner-show-night',
    title: 'Dinner & Show Night',
    shortDescription: 'A complete evening combining signature dining and live entertainment.',
    fullDescription:
      'Enjoy a carefully planned night built around food, entertainment, and time to explore the casino. Begin with drinks, continue with a signature dinner, and finish the evening with live performances and a relaxed lounge session.',
    location: 'Signature Restaurant',
    venue: 'Grand Palace Casino',
    level: 'Level 1',
    date: 'August 18, 2026',
    dateLabel: 'Aug 18',
    time: '19:00',
    dressCode: 'Dinner Chic',
    image: require('./../assets/event-dinner-and-show-night.png'),
    stops: [
      {id: 'welcome-aperitif', time: '18:30', title: 'Welcome Aperitif', location: 'Signature Bar', reminderOptions: [15, 30, 60]},
      {id: 'signature-dinner-2', time: '19:00', title: 'Signature Dinner', location: 'Signature Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'pre-show-cocktails', time: '20:30', title: 'Pre-Show Cocktails', location: 'Noir Lounge', reminderOptions: [15, 30, 60]},
      {id: 'opening-performance', time: '21:00', title: 'Opening Performance', location: 'Grand Theatre', reminderOptions: [15, 30, 60]},
      {id: 'main-show', time: '21:30', title: 'Main Show', location: 'Grand Theatre', reminderOptions: [15, 30, 60]},
      {id: 'after-show-lounge', time: '23:00', title: 'After-Show Lounge', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'red-carpet-evening',
    title: 'Red Carpet Evening',
    shortDescription: 'A premium night of cocktails, dining, shows, and late-night entertainment.',
    fullDescription:
      'Experience one of the casino\'s signature premium evenings with a program spanning several areas of the venue. Dress for the occasion and move from the welcome reception to dinner, entertainment, and a late-night celebration.',
    location: 'Red Carpet Hall',
    venue: 'Grand Palace Casino',
    level: 'Level 2',
    date: 'August 19, 2026',
    dateLabel: 'Aug 19',
    time: '18:45',
    dressCode: 'Gala Red',
    image: require('./../assets/event-red-carpet-evening.png'),
    stops: [
      {id: 'red-carpet-welcome', time: '18:00', title: 'Red Carpet Welcome', location: 'Red Carpet Hall', reminderOptions: [15, 30, 60]},
      {id: 'champagne-reception', time: '18:45', title: 'Champagne Reception', location: 'Grand Lobby', reminderOptions: [15, 30, 60]},
      {id: 'gala-dinner', time: '19:30', title: 'Gala Dinner', location: 'Grand Ballroom', reminderOptions: [15, 30, 60]},
      {id: 'special-live-show', time: '21:00', title: 'Special Live Show', location: 'Main Stage Hall', reminderOptions: [15, 30, 60]},
      {id: 'casino-night', time: '22:30', title: 'Casino Night', location: 'Casino Floor', reminderOptions: [15, 30, 60]},
      {id: 'midnight-celebration', time: '00:00', title: 'Midnight Celebration', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'weekend-celebration',
    title: 'Weekend Celebration',
    shortDescription: 'A lively weekend program filled with music, food, and entertainment.',
    fullDescription:
      'Celebrate the weekend with an evening program designed to keep something happening throughout the night. Explore different areas of the casino as the atmosphere moves from relaxed early-evening drinks to live entertainment and a late-night party.',
    location: 'Weekend Hall',
    venue: 'Grand Palace Casino',
    level: 'Main Hall',
    date: 'August 20, 2026',
    dateLabel: 'Aug 20',
    time: '19:00',
    dressCode: 'Weekend Smart',
    image: require('./../assets/event-weekend-celebration.png'),
    stops: [
      {id: 'weekend-welcome', time: '18:00', title: 'Weekend Welcome', location: 'Grand Lobby', reminderOptions: [15, 30, 60]},
      {id: 'cocktail-session', time: '19:00', title: 'Cocktail Session', location: 'Signature Bar', reminderOptions: [15, 30, 60]},
      {id: 'dinner-experience', time: '20:00', title: 'Dinner Experience', location: 'Signature Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'live-entertainment', time: '21:30', title: 'Live Entertainment', location: 'Grand Theatre', reminderOptions: [15, 30, 60]},
      {id: 'casino-highlights', time: '22:45', title: 'Casino Floor Highlights', location: 'Casino Floor', reminderOptions: [15, 30, 60]},
      {id: 'weekend-party', time: '00:00', title: 'Weekend Party', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
    ],
  },
  {
    id: 'midnight-celebration-event',
    title: 'Midnight Celebration',
    shortDescription: 'A late-night casino experience leading into a special midnight finale.',
    fullDescription:
      'Designed for guests who prefer a later start, Midnight Celebration brings together evening dining, music, casino entertainment, and a special countdown. Follow the program through the night and stay for the final lounge session after midnight.',
    location: 'Skyline Bar',
    venue: 'Grand Palace Casino',
    level: 'Rooftop',
    date: 'August 21, 2026',
    dateLabel: 'Aug 21',
    time: '20:45',
    dressCode: 'Midnight Elegance',
    image: require('./../assets/event-midnight-celebration.png'),
    stops: [
      {id: 'evening-welcome', time: '20:00', title: 'Evening Welcome', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
      {id: 'cocktail-lounge-session', time: '20:45', title: 'Cocktail & Lounge Session', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
      {id: 'late-dinner', time: '21:30', title: 'Late Dinner', location: 'Signature Restaurant', reminderOptions: [15, 30, 60]},
      {id: 'live-stage-performance', time: '22:45', title: 'Live Stage Performance', location: 'Main Stage Hall', reminderOptions: [15, 30, 60]},
      {id: 'midnight-countdown', time: '23:45', title: 'Midnight Countdown', location: 'Rooftop Deck', reminderOptions: [15, 30, 60]},
      {id: 'after-midnight-lounge', time: '00:15', title: 'After-Midnight Lounge', location: 'Skyline Bar', reminderOptions: [15, 30, 60]},
    ],
  },
];

export const venues: Venue[] = [
  {
    id: 'royal-spa',
    title: 'Royal Spa',
    category: 'Wellness & Spa',
    hours: '10:00 – 22:00',
    shortDescription: 'Premium wellness & relaxation',
    fullDescription:
      'An oasis of calm within Grand Palace Casino. Offering premium treatments, thermal pools, and private suites designed for complete restoration and luxury relaxation. The Royal Spa experience is entirely tailored to each guest.',
    image: require('./../assets/venue-royal-spa.png'),
    marker: {top: '18%', left: '61%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['17:00', '18:00', '18:30', '19:00', '19:30'],
  },
  {
    id: 'signature-restaurant',
    title: 'Signature Restaurant',
    category: 'Dining',
    hours: '17:00 – 00:30',
    shortDescription: 'Chef-led tasting & dinner',
    fullDescription:
      'An elegant dining venue serving signature tasting menus, late evening service, and intimate table settings made for casino nights that begin with style.',
    image: require('./../assets/venue-signature-restaurant.png'),
    marker: {top: '46%', left: '30%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['18:00', '19:00', '20:00', '21:00', '22:00'],
  },
  {
    id: 'skyline-bar',
    title: 'Skyline Bar',
    category: 'Cocktail Bar',
    hours: '18:00 – 02:00',
    shortDescription: 'Signature cocktails & rooftop mood',
    fullDescription:
      'A late-evening cocktail bar with skyline views, live DJ sessions, and a polished social atmosphere designed for pre-show drinks and after-midnight conversations.',
    image: require('./../assets/venue-skyline-bar.png'),
    marker: {top: '22%', left: '75%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['19:00', '20:00', '21:30', '23:00', '00:30'],
  },
  {
    id: 'pool-terrace',
    title: 'Pool Terrace',
    category: 'Pool & Lounge',
    hours: '12:00 – 23:00',
    shortDescription: 'Outdoor cocktails & sunbeds',
    fullDescription:
      'A terrace experience with evening cocktails, sunset seating, private cabanas, and a warm social atmosphere that gradually transitions into night entertainment.',
    image: require('./../assets/venue-pool-terrace.png'),
    marker: {top: '78%', left: '72%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['16:00', '17:30', '19:00', '20:30', '22:00'],
  },
  {
    id: 'vip-lounge',
    title: 'VIP Lounge',
    category: 'Private Lounge',
    hours: '18:00 – 03:00',
    shortDescription: 'Private hosting & premium tables',
    fullDescription:
      'An exclusive lounge for premium guests with secluded seating, private hosting, curated bottle service, and direct access to the main casino floor.',
    image: require('./../assets/venue-vip-lounge.png'),
    marker: {top: '39%', left: '58%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['18:30', '20:00', '21:00', '22:30', '00:00'],
  },
  {
    id: 'show-lounge',
    title: 'Show Lounge',
    category: 'Entertainment Hall',
    hours: '19:00 – 01:00',
    shortDescription: 'Main performances & live acts',
    fullDescription:
      'The central show venue for live bands, headline performances, gala moments, and stylish seated entertainment during the evening program.',
    image: require('./../assets/venue-show-lounge.png'),
    marker: {top: '60%', left: '52%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['19:30', '20:30', '21:30', '22:30', '23:30'],
  },
  {
    id: 'grand-buffet',
    title: 'Grand Buffet',
    category: 'Dining Hall',
    hours: '17:30 – 23:30',
    shortDescription: 'Large dinner hall & quick reservations',
    fullDescription:
      'A lively dining hall with broad evening menus, fast reservations, and easy access for guests who want dinner between events without losing the flow of the night.',
    image: require('./../assets/venue-grand-buffet.png'),
    marker: {top: '34%', left: '22%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['18:00', '19:00', '20:00', '21:00', '22:00'],
  },
  {
    id: 'private-cabana',
    title: 'Private Cabana',
    category: 'Outdoor Retreat',
    hours: '16:00 – 23:00',
    shortDescription: 'Reserved terrace cabana experience',
    fullDescription:
      'A private outdoor retreat for small groups, ideal for pre-dinner drinks, poolside downtime, and relaxed late-summer evening bookings.',
    image: require('./../assets/venue-private-cabana.png'),
    marker: {top: '72%', left: '24%'},
    bookingDates: ['Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23'],
    bookingTimes: ['16:30', '18:00', '19:30', '21:00', '22:30'],
  },
];

export const initialActivities: EveningActivity[] = [
  {id: 'arrival', time: '18:30', title: 'Arrival', status: 'done'},
  {id: 'dinner', time: '19:00', title: 'Dinner', status: 'done'},
  {id: 'roulette-night', time: '20:30', title: 'Roulette Night', status: 'highlight', reminderLabel: 'Reminder · 15 min before'},
  {id: 'live-show', time: '21:30', title: 'Live Show', status: 'upcoming'},
  {id: 'cocktail-bar', time: '23:00', title: 'Cocktail Bar', status: 'upcoming'},
];

export const readyLooks: EveningLook[] = [
  {id: 'casual', label: 'Casual Visit', image: require('./../assets/look-ivory-classic.png'), caption: 'Casual Visit · recommended attire'},
  {id: 'dinner', label: 'Dinner', image: require('./../assets/look-monochrome-chic.png'), caption: 'Dinner · recommended attire'},
  {id: 'show', label: 'Show Night', image: require('./../assets/look-black-tie.png'), caption: 'Show Night · recommended attire'},
  {id: 'date', label: 'Date Night', image: require('./../assets/look-black-tie.png'), caption: 'Date Night · recommended attire'},
  {id: 'vip', label: 'VIP Evening', image: require('./../assets/look-crimson-gala.png'), caption: 'VIP Evening · recommended attire'},
  {id: 'celebration', label: 'Celebration', image: require('./../assets/look-crimson-gala.png'), caption: 'Celebration · recommended attire'},
];

export const readyChecklist = [
  'ID / Documents',
  'Reservation',
  'Wallet',
  'Phone',
  'Phone Charged',
  'Outfit Ready',
  'Parking Info',
  'Event Reminder',
];

export const gameGuides: GameGuide[] = [
  {
    id: 'roulette',
    title: 'Roulette',
    shortDescription:
      'One of the most iconic casino games in the world. Learn the basics, understand the bets, and approach the roulette table with confidence on your first visit.',
    beginnerLabel: 'Beginner\'s Guide',
    image: require('./../assets/game-roulette.png'),
    sections: [
      {
        title: 'What Is Roulette?',
        body:
          'Roulette is one of the oldest and most recognisable casino games. A wheel divided into numbered pockets from 0 to 36 spins alongside a small ball. Where the ball lands determines the outcome. The game requires no prior knowledge or experience; it is a game of pure chance.',
      },
      {
        title: 'How It Works',
        body:
          'Before the wheel spins, players place their chips on the betting layout, a numbered grid that mirrors the wheel. The croupier then spins the wheel in one direction and releases the ball in the opposite direction.',
      },
      {
        title: 'Basic Terms',
        body:
          'Inside bets cover specific numbers or small groups of numbers. Outside bets cover larger categories such as red or black, odd or even, and high or low, usually with lower payouts and better odds.',
      },
    ],
  },
  {
    id: 'blackjack',
    title: 'Blackjack',
    shortDescription: 'Learn how to reach 21, understand the dealer flow, and feel more comfortable before sitting at the table.',
    beginnerLabel: 'Easy To Start',
    image: require('./../assets/game-blackjack.png'),
    sections: [
      {title: 'Goal', body: 'Blackjack is about building a hand closer to 21 than the dealer without going over.'},
      {title: 'Core Moves', body: 'Hit adds a card, stand keeps your hand, double increases your bet, and split creates two hands from a pair.'},
      {title: 'What To Expect', body: 'The pace is social and easy to follow. Dealers guide the action and table etiquette is straightforward for first-time guests.'},
    ],
  },
  {
    id: 'baccarat',
    title: 'Baccarat',
    shortDescription: 'A calm, elegant game built around simple outcomes and easy choices.',
    beginnerLabel: 'Classic Table',
    image: require('./../assets/game-baccarat.png'),
    sections: [
      {title: 'Overview', body: 'Players bet on the player hand, banker hand, or a tie. The hand closest to nine wins.'},
      {title: 'Flow', body: 'Cards are dealt automatically according to fixed drawing rules, so the focus stays on the betting decision.'},
      {title: 'Atmosphere', body: 'Baccarat usually feels refined and relaxed, making it approachable despite its glamorous reputation.'},
    ],
  },
  {
    id: 'poker',
    title: 'Poker',
    shortDescription: 'Get familiar with table rhythm, hand values, and the social strategy behind poker.',
    beginnerLabel: 'Table Confidence',
    image: require('./../assets/game-poker.png'),
    sections: [
      {title: 'Basics', body: 'Poker combines card strength, betting choices, and reading the flow of the table.'},
      {title: 'Hand Values', body: 'Pairs, straights, flushes, and full houses are part of the standard hand ranking system.'},
      {title: 'Mindset', body: 'Observation matters as much as your cards. Patience helps more than constant action.'},
    ],
  },
  {
    id: 'craps',
    title: 'Craps',
    shortDescription: 'A high-energy dice game with lots of excitement and table momentum.',
    beginnerLabel: 'Fast & Social',
    image: require('./../assets/game-craps.png'),
    sections: [
      {title: 'Start', body: 'Craps begins with a come-out roll and a few key starter bets that are easy to learn.'},
      {title: 'Layout', body: 'The table looks complex at first, but beginners can focus on pass line bets and grow from there.'},
      {title: 'Vibe', body: 'It is one of the liveliest games in the casino, with shared reactions and lots of cheering.'},
    ],
  },
  {
    id: 'slots',
    title: 'Slots',
    shortDescription: 'The easiest way to start, with simple controls, varied themes, and quick rounds.',
    beginnerLabel: 'Instant Play',
    image: require('./../assets/game-slots.png'),
    sections: [
      {title: 'How To Play', body: 'Choose your stake, spin, and watch symbol combinations land across paylines or reels.'},
      {title: 'Features', body: 'Many machines include bonus rounds, free spins, and themed animations.'},
      {title: 'Good To Know', body: 'Set a budget and pace your session so the experience stays fun and comfortable.'},
    ],
  },
  {
    id: 'sic-bo',
    title: 'Sic Bo',
    shortDescription: 'A dice-based game with many possible outcomes and a clear visual betting board.',
    beginnerLabel: 'Dice Guide',
    image: require('./../assets/game-sic-bo.png'),
    sections: [
      {title: 'Concept', body: 'Sic Bo uses three dice. Players bet on totals, combinations, or specific results.'},
      {title: 'Simple Entry', body: 'Small and big bets are common beginner choices because they are easy to understand.'},
      {title: 'Experience', body: 'The game is quick, visual, and interesting if you enjoy variety in betting options.'},
    ],
  },
  {
    id: 'casino-war',
    title: 'Casino War',
    shortDescription: 'A very simple card game with almost no learning curve and fast rounds.',
    beginnerLabel: 'Very Easy',
    image: require('./../assets/game-casino-war.png'),
    sections: [
      {title: 'Rules', body: 'You and the dealer each receive one card. Higher card wins.'},
      {title: 'Tie Option', body: 'If cards tie, players may choose to go to war for a chance to stay in the round.'},
      {title: 'Why Try It', body: 'It is ideal if you want something light, quick, and easy between bigger activities.'},
    ],
  },
];

export const defaultReminderSelections = events.reduce<Record<string, number | null>>((acc, event) => {
  acc[event.id] = event.id === 'golden-casino-night' ? 15 : null;
  return acc;
}, {});

export const defaultBooking: BookingSelection = {
  venueId: 'royal-spa',
  date: 'Aug 21',
  time: '18:30',
};
