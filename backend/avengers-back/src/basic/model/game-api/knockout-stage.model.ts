export interface KnockoutStageApi {
  attemptId: string;
  groupStage: GroupApi[];
  knockout: KnockoutRoundApi[];
  finalists: FinalistsApi;
}

export interface KnockoutStageApiProcessed {
  attemptId: string;
  groupStage: GroupApi[];
  knockout: KnockoutRoundApi[];
  finalists: FinalistsApi;
  encounters: EncountersApi;
  teamNames: Record<string, string>;
}

export interface GroupApi {
  groupId: string;
  encounterIds: string[];
  standings: GroupStandingApi[];
}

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

export interface KnockoutRoundApi {
  stageCode: KnockoutStageCode;
  matches: KnockoutMatchApi[];
}

export type KnockoutStageCode =
  | 'ROUND_OF_16'
  | 'QUARTERFINAL'
  | 'SEMIFINAL'
  | 'FINAL_STAGE';

export interface KnockoutMatchApi {
  slot: number;
  encounterId: string;
  teamAId: string;
  teamBId: string;
  winnerTeamId: string;
  nextStageCode: KnockoutStageCode;
  nextSlot: number;
}

export interface FinalistsApi {
  playerTeamId: string;
  opponentTeamId: string;
}

export interface EncountersApi {
  attemptId: string;
  encounters: Record<string, EncounterApi[]>
}

export interface EncounterApi {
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
  damageByTeam: TeamDamageApi[];
}

export interface EncounterResultApi {
  teamId: string;
  resultCode: string;
}

export interface TeamDamageApi {
  teamId: string;
  damageDealt: number;
}

export type StageIds =
  | 'round-of-16'
  | 'quarterfinal'
  | 'semifinal'
  | 'final_stage';