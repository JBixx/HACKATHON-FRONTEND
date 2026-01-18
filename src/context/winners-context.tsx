'use client';

import React, { createContext, useContext, ReactNode } from 'react';

export type Winners = {
  first: string;
  second: string;
  third: string;
};

interface WinnersContextType {
  winners: Winners;
  setWinners: (winners: Winners) => Promise<void>;
  areResultsPublished: boolean;
  publishResults: (published: boolean, winnersToPublish?: Winners) => Promise<void>;
  preselected: string[];
  setPreselected: (preselected: string[]) => Promise<void>;
  arePreselectionsPublished: boolean;
  publishPreselections: (published: boolean, preselectedToPublish?: string[]) => Promise<void>;
  documentPreselectionsName?: string | null;
  documentPreselectionsUrl?: string | null;
  loading: boolean;
  refreshResults: () => Promise<void>;
}

const WinnersContext = createContext<WinnersContextType | undefined>(undefined);

const initialWinners: Winners = {
  first: 'none',
  second: 'none',
  third: 'none',
};

export const WinnersProvider = ({ children }: { children: ReactNode }) => {
  const setWinners = async (winners: Winners) => {};
  const publishResults = async (published: boolean, winnersToPublish?: Winners) => {};
  const setPreselected = async (preselected: string[]) => {};
  const publishPreselections = async (published: boolean, preselectedToPublish?: string[]) => {};
  const refreshResults = async () => {};

  return (
    <WinnersContext.Provider value={{ 
      winners: initialWinners,
      setWinners,
      areResultsPublished: false,
      publishResults,
      preselected: [],
      setPreselected,
      arePreselectionsPublished: false,
      publishPreselections,
      documentPreselectionsName: null,
      documentPreselectionsUrl: null,
      loading: false,
      refreshResults
    }}>
      {children}
    </WinnersContext.Provider>
  );
};

export const useWinners = () => {
  const context = useContext(WinnersContext);
  if (context === undefined) {
    throw new Error('useWinners must be used within a WinnersProvider');
  }
  return context;
};
