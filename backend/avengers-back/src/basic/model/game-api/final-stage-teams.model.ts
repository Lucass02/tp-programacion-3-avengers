export interface FinalStageHeroApi {
  heroId: string;
  status: string;
  condition: string;
  maximumEnergy: number;
  currentEnergy: number;
  maximumAbilityPoints: number;
  currentAbilityPoints: number;
  returnAtTurn: number;
}

export interface FinalStageSideApi {
  teamId: string;
  leaderId: string;
  strategyCode: string;
  heroes: FinalStageHeroApi[];
  vacantActiveHeroIds: string[];
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
}

export interface FinalStageTeamsApi {
  variant: string;
  player: FinalStageSideApi;
  opponent: FinalStageSideApi;
}

export interface FinalStageTeamsApi {
  variant: string;
  attemptId: string;
  player: FinalStageSideApi;
  opponent: FinalStageSideApi;
}