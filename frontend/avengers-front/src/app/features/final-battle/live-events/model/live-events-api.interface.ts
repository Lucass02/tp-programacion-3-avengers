export interface LiveEventLineApi {
  type: string;
  speakerId: string | null;
  speakerName?: string;
  text: string;
  lineSequence: number;
}
export interface LiveEventApi {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  values: LiveEventValuesApi;
  lines: LiveEventLineApi[];
}
export interface LiveEventsApi {
  status: string;
  outcomeCode: string | null;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  events: LiveEventApi[];
}
export interface LiveEventValuesApi {
  actorHeroId?: string;
  actorName?: string;
  targetId?: string;
  targetName?: string;
  amount?: number;
  damage?: number;
  healing?: number;
  apChange?: number;
  abilityPoints?: number;
  actionName?: string;
}