export interface FinalStageApi {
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
  terminalReasonCode: string;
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
  narrative: FinalStageNarrativeApi;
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
  playerTeamId?: string;
  opponentTeamId?: string;
  actorHeroId?: string;
  targetSideCode?: string;
  actionName?: string;
  actionCode?: string;
  targetHeroIds?: string[];
  targetId?: string;
  amount?: number;
  damage?: number;
  energy?: number;
  apChange?: number;
  abilityPoints?: number;
}