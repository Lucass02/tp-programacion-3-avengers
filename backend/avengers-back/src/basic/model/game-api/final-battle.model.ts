export interface FinalBattleParticipantsApi {
  playerTeamId: string;
  opponentTeamId: string;
}

export interface FinalBattleCompletionApi {
  outcomeCode: string;
  endingCode: string;
  terminalReasonCode: string | null;
  endingEventSequences: number[];
}

export interface FinalBattleDoomApi {
  narrativeCharacterId: string;
  maximumEnergy: number;
  currentEnergy: number;
  threatLevelCode: string;
}

export interface FinalBattleStateApi {
  variant: string;
  attemptId: string;
  status: string;
  phase: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  participants: FinalBattleParticipantsApi;
  completion: FinalBattleCompletionApi | null;
  doom?: FinalBattleDoomApi;
  opponentAlignmentCode?: string;
  revealEventSequence?: number;
}

export interface FinalBattleHeroApi {
  heroId: string;
  status: string;
  condition: string;
  maximumEnergy: number;
  currentEnergy: number;
  maximumAbilityPoints: number;
  currentAbilityPoints: number;
  returnAtTurn: number;
}

export interface FinalBattleSideApi {
  teamId: string;
  leaderId: string;
  strategyCode: string;
  heroes: FinalBattleHeroApi[];
  vacantActiveHeroIds: string[];
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
}

export interface FinalBattleTeamsApi {
  variant: string;
  attemptId: string;
  player: FinalBattleSideApi;
  opponent: FinalBattleSideApi;
  doom?: FinalBattleDoomApi;
}

export interface FinalBattleActionTargetApi {
  targetType: string;
  targetId: string;
  sideCode: string;
}

export interface FinalBattleActionApi {
  actionId: string;
  actionCode: string;
  label: string;
  description: string;
  actorHeroId?: string;
  abilityId?: string;
  itemId?: string;
  strategyCode?: string;
  roleCombination?: string;
  outgoingHeroId?: string;
  incomingHeroId?: string;
  target: FinalBattleActionTargetApi | null;
  cost: { abilityPoints: number };
}

export interface FinalBattleActionsApi {
  attemptId: string;
  phase: string;
  normalTurn: number;
  language: string;
  actions: FinalBattleActionApi[];
}

export interface FinalBattleNarrativeLineApi {
  lineSequence: number;
  type: string;
  speakerId: string | null;
  text: string;
}

export interface FinalBattleEventApi {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  values: Record<string, string | number | string[]>;
  narrative: { lines: FinalBattleNarrativeLineApi[] } | null;
}

export interface FinalBattleEventsApi {
  attemptId: string;
  language: string;
  events: FinalBattleEventApi[];
}

export interface FinalBattleCommandApi {
  type: string;
  actionId?: string;
}

export interface FinalBattleReceiptApi {
  phase: string;
  normalTurn: number;
  status: string;
  completionOutcome: string | null;
  endingCode: string | null;
  terminalReasonCode: string | null;
  emittedEvents: FinalBattleEventApi[];
  nextDecisionRequired: boolean;
}

export interface FinalBattleInventoryItemApi {
  itemId: string;
  quantity: number;
  legalUseContexts: string[];
}

export interface FinalBattleInventoryApi {
  attemptId: string;
  teamId: string;
  items: FinalBattleInventoryItemApi[];
}

export interface FinalBattlePowerUpApi {
  id: string;
  name: string;
  description: string;
  categoryCode: string;
  price: number;
  targetScope: string;
  useContexts: string[];
}

export interface FinalBattlePowerUpCatalogApi {
  language: string;
  powerUps: FinalBattlePowerUpApi[];
}

export interface FinalBattleStrategyApi {
  code: string;
  label: string;
  description: string;
}

export interface FinalBattleStrategyCatalogApi {
  language: string;
  strategies: FinalBattleStrategyApi[];
}
