import { CombatStrategy } from './team-configuration.model';

export interface SaveTeamConfigurationBodyApi {
  companionIds: string[];
  activeHeroIds: string[];
  strategy: CombatStrategy;
}

export interface SaveTeamConfigurationApi {
  teamId: string;
  configuration: {
    leaderId: string;
    companionIds: string[];
    activeHeroIds: string[];
    inactiveHeroIds: string[];
    strategyCode: CombatStrategy;
  };
  journeyReplaced: boolean;
  currentAttempt: { attemptId: string; status: string } | null;
}