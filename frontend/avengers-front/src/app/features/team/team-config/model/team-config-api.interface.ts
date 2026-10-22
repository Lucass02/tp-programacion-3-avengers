export type CombatStrategy = 'AGGRESSIVE' | 'DEFENSIVE' | 'BALANCED' | 'PRAGMATIC';

export interface TeamMember {
  heroId: string;
  displayName: string;
  primaryRole: string;
  isLeader: boolean;
  isActive: boolean;
}

export interface CatalogHero {
  heroId: string;
  displayName: string;
  primaryRole: string;
  secondaryRole: string;
  eligibility: string;
  inTeam: boolean;
}

export interface StrategyOption {
  code: CombatStrategy;
  label: string;
  description: string;
  selected: boolean;
}

export interface TeamConfigAttempt {
  attemptId: string;
  status: string;
}

export interface TeamConfigEditability {
  members: boolean;
  formation: boolean;
  strategy: boolean;
}

export interface TeamConfigReceipt {
  journeyReplaced: boolean;
}

export interface TeamConfigApi {
  teamId: string;
  leaderId: string;
  strategy: CombatStrategy;
  members: TeamMember[];
  catalog: CatalogHero[];
  totalHeroes: number;
  visibleHeroes: number;
  appliedFilters: { searchTerm: string; role: string };
  strategies: StrategyOption[];
  currentAttempt: TeamConfigAttempt | null;
  editability: TeamConfigEditability;
  receipt?: TeamConfigReceipt;
}

export interface SaveTeamConfigBody {
  companionIds: string[];
  activeHeroIds: string[];
  strategy: CombatStrategy;
}