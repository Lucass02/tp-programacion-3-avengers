export interface LiveEventLineModel {
  type: string;
  speakerId: string | null;
  speakerName?: string;
  text: string;
  lineSequence: number;
}
export interface LiveEventModel {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  values: LiveEventValuesModel;
  lines: LiveEventLineModel[];
}
export interface LiveEventsModel {
  status: string;
  outcomeCode: string | null;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  events: LiveEventModel[];
}
export interface LiveEventValuesModel {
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