export interface TeamStatusHeroApi {
  heroId: string;
  status: string;
  condition: string;
  maximumEnergy: number;
  currentEnergy: number;
  maximumAbilityPoints: number;
  currentAbilityPoints: number;
  returnAtTurn: number;
}

export interface TeamStatusSideApi {
  teamId: string;
  leaderId: string;
  strategyCode: string;
  heroes: TeamStatusHeroApi[];
  vacantActiveHeroIds: string[];
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
}

export interface TeamStatusTeamsApi {
  variant: string;
  attemptId: string;
  player: TeamStatusSideApi;
  opponent: TeamStatusSideApi;
}

export interface TeamStatusCompletionApi {
  outcomeCode: string;
  terminalReasonCode: string;
  endingEventSequences: number[];
}

export interface TeamStatusStageApi {
  variant: string;
  attemptId: string;
  status: string;
  phase: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  participants: {
    playerTeamId: string;
    opponentTeamId: string;
  };
  completion: TeamStatusCompletionApi | null;
}

export interface TeamStatusApi {
  stage: TeamStatusStageApi;
  teams: TeamStatusTeamsApi | null;
}