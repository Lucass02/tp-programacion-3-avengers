export interface LiveEventLineModel {
  type: string;
  speakerId: string | null;
  text: string;
  lineSequence: number;
}
export interface LiveEventModel {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  lines: LiveEventLineModel[];
}
export interface LiveEventsModel {
  status: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  events: LiveEventModel[];
}