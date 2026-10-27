export type FinalBattleStatus = 'READY' | 'ACTIVE' | 'COMPLETED';

export type FinalBattleVariant = 'TOURNAMENT_FINAL' | 'DOOMSDAY';

export interface FinalBattleOption {
  actionId: string;
  targetId: string | null;
  sideCode: string;
  cost?: number;
}

export interface FinalBattleActionGroup {
  groupKey: string;
  heroId: string;
  options: FinalBattleOption[];
}

export interface FinalBattleDoom {
  narrativeCharacterId: string;
  currentEnergy?: number;
  maximumEnergy: number;
  threatLevelCode: string;
  revealEventSequence?: number;
}

export interface FinalBattleEvent {
  sequence?: number;
  turn?: number;
  eventCode: string;
  narrativeLines: string[];
}

export interface FinalBattleScreen {
  status: FinalBattleStatus;
  variant: FinalBattleVariant;
  phase?: string; // Por ejemplo, 'FINAL_ATTACK' según la regla 9 del contrato
  opponentAlignmentCode?: string; // Alineación fuera del bloque de Doom
  normalTurn: number;
  turnState: string;
  player: any;
  opponent: any;
  actions: FinalBattleActionGroup[];
  doom?: FinalBattleDoom;
  events?: FinalBattleEvent[];
  inventory?: any[];
}

export interface PlayActionPayload {
  actionId: string;
}