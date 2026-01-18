'use client';

import { createContext, useContext, ReactNode } from 'react';

interface TeamsContextType {
  teams: any[];
  loading: boolean;
  refreshTeams: () => Promise<void>;
  createTeam: (data: any) => Promise<any>;
  updateTeam: (teamId: string, data: any) => Promise<any>;
  deleteTeam: (teamId: string) => Promise<void>;
  addMemberToTeam: (teamId: string, userId: string, role?: string) => Promise<void>;
  removeMemberFromTeam: (teamId: string, userId: string) => Promise<void>;
}

const TeamsContext = createContext<TeamsContextType | undefined>(undefined);

export const TeamsProvider = ({ children }: { children: ReactNode }) => {
  const refreshTeams = async () => {};
  const createTeam = async (data: any) => ({});
  const updateTeam = async (teamId: string, data: any) => ({});
  const deleteTeam = async (teamId: string) => {};
  const addMemberToTeam = async (teamId: string, userId: string, role?: string) => {};
  const removeMemberFromTeam = async (teamId: string, userId: string) => {};

  return (
    <TeamsContext.Provider
      value={{
        teams: [],
        loading: false,
        refreshTeams,
        createTeam,
        updateTeam,
        deleteTeam,
        addMemberToTeam,
        removeMemberFromTeam,
      }}
    >
      {children}
    </TeamsContext.Provider>
  );
};

export const useTeams = () => {
  const context = useContext(TeamsContext);
  if (!context) throw new Error('useTeams must be used within a TeamsProvider');
  return context;
};
 