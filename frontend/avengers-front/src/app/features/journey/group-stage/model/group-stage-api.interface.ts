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

export interface GroupStageApi {
  attemptId: string;
  groups: GroupApi[];
}