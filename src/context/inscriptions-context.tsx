'use client';

import { createContext, useContext, ReactNode } from 'react';

interface InscriptionsContextType {
  inscriptions: any[];
  loading: boolean;
  refreshInscriptions: () => Promise<void>;
  updateInscription: (id: string, data: any) => Promise<void>;
  deleteInscription: (id: string) => Promise<void>;
}

const InscriptionsContext = createContext<InscriptionsContextType | undefined>(undefined);

export const InscriptionsProvider = ({ children }: { children: ReactNode }) => {
  const refreshInscriptions = async () => {};
  const updateInscription = async (id: string, data: any) => {};
  const deleteInscription = async (id: string) => {};

    return (
    <InscriptionsContext.Provider
      value={{ inscriptions: [], loading: false, refreshInscriptions, updateInscription, deleteInscription }}
    >
            {children}
        </InscriptionsContext.Provider>
    );
};

export const useInscriptions = () => {
    const context = useContext(InscriptionsContext);
  if (!context) {
    throw new Error('useInscriptions must be used within an InscriptionsProvider');
    }
    return context;
};
