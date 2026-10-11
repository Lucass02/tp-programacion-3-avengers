export interface GroupStandingApi {
  position: number;
  teamId: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
  damageDealt: number;
  damageReceived: number;
  damageDifference: number;
  tieBreakRank: number;
  qualified: boolean;
}

export interface GroupApi {
  groupId: string;
  encounterIds: string[];
  standings: GroupStandingApi[];
}

export interface JourneyStagesApi {
  attemptId: string;
  groupStage: { groups: GroupApi[] };
}

export interface EncounterResultApi {
  teamId: string;
  resultCode: 'WIN' | 'DRAW' | 'LOSS';
}

export interface EncounterDamageApi {
  teamId: string;
  damageDealt: number;
}

export interface EncounterSummaryApi {
  encounterId: string;
  stageId: string;
  stageCode: string;
  groupId: string | null;
  teamAId: string;
  teamBId: string;
  winnerTeamId: string | null;
  resolutionCode: string;
  rivalEncounter: boolean;
  results: EncounterResultApi[];
  damageByTeam: EncounterDamageApi[];
}

export interface JourneyEncountersApi {
  attemptId: string;
  encounters: EncounterSummaryApi[];
}