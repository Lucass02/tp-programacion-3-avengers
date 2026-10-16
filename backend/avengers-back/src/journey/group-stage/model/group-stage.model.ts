export type EncounterStatus = 'PLAYED' | 'PENDING';
export type EncounterResultCode = 'WIN' | 'DRAW' | 'LOSS';

export interface GroupStandingModel {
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

export interface GroupSummaryModel {
  groupId: string;
  containsPlayerTeam: boolean;
  standings: GroupStandingModel[];
}

export interface EncounterTeamModel {
  teamId: string;
  teamName: string;
  isPlayerTeam: boolean;
  resultCode: EncounterResultCode | null;
  damageDealt: number | null;
}

export interface GroupEncounterModel {
  encounterId: string;
  status: EncounterStatus;
  teamA: EncounterTeamModel;
  teamB: EncounterTeamModel;
  winnerTeamId: string | null;
  resolutionCode: string | null;
}

export interface GroupStageModel {
  attemptId: string;
  playerTeamId: string;
  selectedGroupId: string | null;
  groups: GroupSummaryModel[];
  encounters: GroupEncounterModel[];
}