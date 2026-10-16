export type EncounterStatus = 'PLAYED' | 'PENDING';
export type EncounterResultCode = 'WIN' | 'DRAW' | 'LOSS';

export interface GroupStandingApi {
  position: number;
  teamId: string;
  teamName: string;
  isPlayerTeam: boolean;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
  damageDealt: number;
  damageReceived: number;
  damageDifference: number;
  qualified: boolean;
}

export interface GroupSummaryApi {
  groupId: string;
  containsPlayerTeam: boolean;
  standings: GroupStandingApi[];
}

export interface EncounterTeamApi {
  teamId: string;
  teamName: string;
  isPlayerTeam: boolean;
  resultCode: EncounterResultCode | null;
  damageDealt: number | null;
}

export interface GroupEncounterApi {
  encounterId: string;
  status: EncounterStatus;
  teamA: EncounterTeamApi;
  teamB: EncounterTeamApi;
  winnerTeamId: string | null;
  resolutionCode: string | null;
}

export interface GroupStageApi {
  attemptId: string;
  playerTeamId: string;
  selectedGroupId: string | null;
  groups: GroupSummaryApi[];
  encounters: GroupEncounterApi[];
}