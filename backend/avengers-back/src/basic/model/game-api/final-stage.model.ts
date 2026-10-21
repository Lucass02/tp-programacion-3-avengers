export interface  FinalStageApi {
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
  completion: FinalStageCompletionApi | null;
}
export interface FinalStageCompletionApi {
  outcomeCode: string;
  endingCode: string;
  terminalReasonCode: string | null;
  endingEventSequences: number[];
}
export interface FinalStageEventsApi {
  attemptId: string;
  language: string;
  events: FinalStageEventApi[];
}
export interface FinalStageEventApi {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  values: FinalStageEventValuesApi;
  narrative: FinalStageNarrativeApi | null;
}
export interface FinalStageNarrativeApi {
  lines: FinalStageNarrativeLineApi[];
}
export interface FinalStageNarrativeLineApi {
  type: string;
  speakerId: string | null;
  text: string;
  lineSequence: number;
}

export interface FinalStageEventValuesApi {
  actorIdentityId?: string;
  actorHeroId?: string;
  actorSideCode?: string;
  targetHeroIds?: string[];
  targetId?: string;
  targetHeroId?: string;
  amount?: number;
  damage?: number;
  healing?: number;
  apChange?: number;
  abilityPoints?: number;
  energy?: number;
  actionName?: string;
  actionCode?: string;
  strategyCode?: string;
  itemName?: string;
  effectCode?: string;
  statCode?: string;
  targetSideCode?: string;
  previousIdentityId?: string;
  speakerTeamId?: string;
  playerTeamId?: string;
  opponentTeamId?: string;
  alignmentCode?: string;
  nextNormalTurn?: number;
}