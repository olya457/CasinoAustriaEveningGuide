import React, {createContext, useContext, useMemo, useState} from 'react';
import {
  defaultBooking,
  defaultReminderSelections,
  initialActivities,
  readyChecklist,
} from '../data/content';
import {BookingSelection, EveningActivity, ReminderSelection} from '../types';

type ParkingState = {
  level: number;
  zone: string;
  spot: string;
  savedAt: number | null;
  photoAdded: boolean;
  photoUri: string | null;
};

type AppContextValue = {
  reminders: ReminderSelection;
  setReminder: (eventId: string, value: number | null) => void;
  myEvening: EveningActivity[];
  addActivity: (title: string, time: string) => void;
  toggleActivity: (id: string) => void;
  booking: BookingSelection | null;
  setBooking: (booking: BookingSelection) => void;
  readyLook: string;
  setReadyLook: (lookId: string) => void;
  readyItems: string[];
  toggleReadyItem: (item: string) => void;
  parking: ParkingState;
  selectParkingSpot: (level: number, zone: string, spot: string) => void;
  setParkingPhoto: (photoUri: string | null) => void;
  saveParking: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({children}: {children: React.ReactNode}) {
  const [reminders, setReminders] = useState(defaultReminderSelections);
  const [myEvening, setMyEvening] = useState<EveningActivity[]>(initialActivities);
  const [booking, setBookingState] = useState<BookingSelection | null>(defaultBooking);
  const [readyLook, setReadyLook] = useState('date');
  const [readyItems, setReadyItems] = useState<string[]>([]);
  const [parking, setParking] = useState<ParkingState>({
    level: 1,
    zone: 'A',
    spot: 'A4',
    savedAt: Date.now(),
    photoAdded: false,
    photoUri: null,
  });

  const value = useMemo(
    () => ({
      reminders,
      setReminder: (eventId: string, value: number | null) =>
        setReminders(current => ({...current, [eventId]: value})),
      myEvening,
      addActivity: (title: string, time: string) =>
        setMyEvening(current => [
          ...current,
          {
            id: `${title}-${time}-${Date.now()}`,
            title,
            time,
            status: 'upcoming',
          },
        ]),
      toggleActivity: (id: string) =>
        setMyEvening(current =>
          current.map(item =>
            item.id === id
              ? {
                  ...item,
                  status: item.status === 'done' ? 'upcoming' : 'done',
                }
              : item,
          ),
        ),
      booking,
      setBooking: (nextBooking: BookingSelection) => setBookingState(nextBooking),
      readyLook,
      setReadyLook,
      readyItems,
      toggleReadyItem: (item: string) =>
        setReadyItems(current =>
          current.includes(item)
            ? current.filter(currentItem => currentItem !== item)
            : [...current, item],
        ),
      parking,
      selectParkingSpot: (level: number, zone: string, spot: string) =>
        setParking(current => ({
          ...current,
          level,
          zone,
          spot,
          savedAt: null,
        })),
      setParkingPhoto: (photoUri: string | null) =>
        setParking(current => ({
          ...current,
          photoAdded: photoUri !== null,
          photoUri,
        })),
      saveParking: () =>
        setParking(current => ({
          ...current,
          savedAt: Date.now(),
        })),
    }),
    [booking, myEvening, parking, readyItems, readyLook, reminders],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
