export interface KnockoutStageApi {
  attemptId: string;
  groupStage: GroupApi[];
  knockout: KnockoutRoundApi[];
  finalists: FinalistsApi;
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