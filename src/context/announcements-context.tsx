'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface Annonce {
  id: string;
  titre: string;
  contenu: string;
  cible: 'PUBLIC' | 'INSCRITS';
  hackathonId?: string;
  createdAt: string;
  updatedAt: string;
}

interface AnnouncementsContextType {
  announcements: Annonce[];
  loading: boolean;
}

const AnnouncementsContext = createContext<AnnouncementsContextType | undefined>(undefined);

// Données statiques pour le frontend
const mockAnnouncements: Annonce[] = [
  {
    id: '1',
    titre: 'Bienvenue au Hackathon 2026 !',
    contenu: 'Le Hackathon CFI-CIRAS revient cette année avec des défis passionnants et des prix exceptionnels.',
    cible: 'PUBLIC',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    titre: 'Inscription ouverte',
    contenu: 'Les inscriptions sont désormais ouvertes pour tous les étudiants intéressés par l\'innovation technologique.',
    cible: 'PUBLIC',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const AnnouncementsProvider = ({ children }: { children: ReactNode }) => {
  const [announcements, setAnnouncements] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation du chargement des données
  const load = async () => {
    setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setAnnouncements(mockAnnouncements);
      setLoading(false);
  };

        load();
  }, []);

  return (
    <AnnouncementsContext.Provider value={{ announcements, loading }}>
      {children}
    </AnnouncementsContext.Provider>
  );
};

export const useAnnouncements = () => {
  const context = useContext(AnnouncementsContext);
  if (!context) throw new Error('useAnnouncements must be used within an AnnouncementsProvider');
  return context;
};
 