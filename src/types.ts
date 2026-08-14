export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  MainTabs: undefined;
  EventDetails: {eventId: string};
  UpcomingEvents: undefined;
  VenueDetails: {venueId: string};
  GameDetails: {gameId: string};
};

export type TabParamList = {
  Schedule: undefined;
  Map: undefined;
  MyEvening: undefined;
  Parking: undefined;
  Ready: undefined;
  Games: undefined;
};

export type EventStop = {
  id: string;
  time: string;
  title: string;
  location: string;
  reminderOptions: number[];
};

export type ScheduleEvent = {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  location: string;
  venue: string;
  level: string;
  date: string;
  dateLabel: string;
  time: string;
  dressCode: string;
  image: number;
  stops: EventStop[];
};

export type Venue = {
  id: string;
  title: string;
  category: string;
  hours: string;
  shortDescription: string;
  fullDescription: string;
  image: number;
  marker: {top: string; left: string};
  bookingDates: string[];
  bookingTimes: string[];
};

export type GameGuide = {
  id: string;
  title: string;
  shortDescription: string;
  beginnerLabel: string;
  image: number;
  sections: {title: string; body: string}[];
};

export type EveningLook = {
  id: string;
  label: string;
  image: number;
  caption: string;
};

export type ReminderSelection = {
  [eventId: string]: number | null;
};

export type BookingSelection = {
  venueId: string;
  date: string;
  time: string;
};

export type EveningActivity = {
  id: string;
  title: string;
  time: string;
  status: 'done' | 'upcoming' | 'highlight';
  reminderLabel?: string;
};
