import { CombatStrategy } from '../../../basic/model/game-api/team-configuration.model';

export interface TeamConfigModel {
  teamId: string;
  configuration: TeamConfigurationModel;
  currentAttempt: TeamConfigAttemptModel | null;
  editability: TeamConfigEditabilityModel;
}

export interface TeamConfigurationModel {
  leaderId: string;
  companionIds: string[];
  activeHeroIds: string[];
  strategy: CombatStrategy;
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