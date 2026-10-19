export interface TeamStatusHeroApi {
  heroId: string;
  displayName: string;
  condition: string;
  currentEnergy: number;
  maximumEnergy: number;
  currentAbilityPoints: number;
  maximumAbilityPoints: number;
  returnAtTurn: number;
}

export interface TeamStatusSideApi {
  teamId: string;
  leaderId: string;
  leaderName: string;
  strategyCode: string;
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
  activeHeroes: TeamStatusHeroApi[];
  reserveHeroes: TeamStatusHeroApi[];
}

export interface TeamStatusApi {
  status: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  outcomeCode: string | null;
  player: TeamStatusSideApi | null;
  opponent: TeamStatusSideApi | null;
}