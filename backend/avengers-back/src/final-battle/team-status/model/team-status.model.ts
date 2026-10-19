export interface TeamStatusHeroModel {
  heroId: string;
  displayName: string;
  condition: string;
  currentEnergy: number;
  maximumEnergy: number;
  currentAbilityPoints: number;
  maximumAbilityPoints: number;
  returnAtTurn: number;
}

export interface TeamStatusSideModel {
  teamId: string;
  leaderId: string;
  leaderName: string;
  strategyCode: string;
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
  activeHeroes: TeamStatusHeroModel[];
  reserveHeroes: TeamStatusHeroModel[];
}

export interface TeamStatusModel {
  status: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  outcomeCode: string | null;
  player: TeamStatusSideModel | null;
  opponent: TeamStatusSideModel | null;
}