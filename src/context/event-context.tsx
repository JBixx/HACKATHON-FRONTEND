'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface EventSettings {
    eventName: string;
    registrationsOpen: boolean;
    registrationGoal: number;
    countdownEnabled: boolean;
    currentRegistrations?: number;
    prizes: {
        first: string;
        second: string;
        third: string;
  };
}

interface EventContextType {
    eventSettings: EventSettings;
    setEventSettings: React.Dispatch<React.SetStateAction<EventSettings>>;
    loading: boolean;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

const defaultSettings: EventSettings = {
  eventName: 'Hackathon CFI-CIRAS',
    registrationsOpen: true,
    registrationGoal: 300,
    countdownEnabled: true,
    currentRegistrations: 0,
    prizes: {
    first: '150 000 FCFA',
    second: '100 000 FCFA',
    third: '50 000 FCFA',
  },
};

export const EventProvider = ({ children }: { children: ReactNode }) => {
  const [eventSettings, setEventSettings] = useState<EventSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('eventSettings');
      if (saved) {
        try {
          return { ...defaultSettings, ...JSON.parse(saved) };
        } catch (e) {
        }
      }
    }
    return defaultSettings;
  });
    const [loading, setLoading] = useState(false);

  // Sauvegarder les paramètres dans localStorage
  useEffect(() => {
    localStorage.setItem('eventSettings', JSON.stringify(eventSettings));
  }, [eventSettings]);

    return (
    <EventContext.Provider value={{ eventSettings, setEventSettings, loading }}>
            {children}
        </EventContext.Provider>
    );
};

export const useEvent = () => {
    const context = useContext(EventContext);
  if (!context) {
        throw new Error('useEvent must be used within an EventProvider');
    }
    return context;
};
