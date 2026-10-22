import { CombatStrategy } from './team-configuration.model';

export interface StrategyReferenceApi {
  language: string;
  strategies: StrategyDefinitionApi[];
  compatibility: Record<string, string>;
}

export interface StrategyDefinitionApi {
  code: CombatStrategy;
  label: string;
  description: string;
}