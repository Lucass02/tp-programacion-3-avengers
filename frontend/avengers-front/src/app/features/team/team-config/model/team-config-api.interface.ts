export type CombatStrategy = 'AGGRESSIVE' | 'DEFENSIVE' | 'BALANCED' | 'PRAGMATIC';

export interface TeamConfigApi {
  teamId: string;
  configuration: TeamConfiguration;
  currentAttempt: TeamConfigAttempt | null;
  editability: TeamConfigEditability;
}

export interface TeamConfiguration {
  leaderId: string;
  companionIds: string[];
  activeHeroIds: string[];
  strategy: CombatStrategy;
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