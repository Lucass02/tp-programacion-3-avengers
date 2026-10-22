import { CombatStrategy } from '../../../basic/model/game-api/team-configuration.model';

export interface TeamConfigReceiptModel {
  journeyReplaced: boolean;
}

export interface TeamConfigModel {
  teamId: string;
  leaderId: string;
  strategy: CombatStrategy;
  members: TeamMemberModel[];
  catalog: CatalogHeroModel[];
  totalHeroes: number;
  visibleHeroes: number;
  appliedFilters: { searchTerm: string; role: string };
  strategies: StrategyOptionModel[];
  currentAttempt: TeamConfigAttemptModel | null;
  editability: TeamConfigEditabilityModel;
  receipt?: TeamConfigReceiptModel;
}

export interface TeamMemberModel {
  heroId: string;
  displayName: string;
  primaryRole: string;
  isLeader: boolean;
  isActive: boolean;
}

export interface CatalogHeroModel {
  heroId: string;
  displayName: string;
  primaryRole: string;
  secondaryRole: string;
  eligibility: string;
  inTeam: boolean;
}

export interface StrategyOptionModel {
  code: CombatStrategy;
  label: string;
  description: string;
  selected: boolean;
}

export interface TeamConfigAttemptModel {
  attemptId: string;
  status: string;
}

export interface TeamConfigEditabilityModel {
  members: boolean;
  formation: boolean;
  strategy: boolean;
}