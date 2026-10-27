export type FinalBattleVariant = 'TOURNAMENT_FINAL' | 'DOOMSDAY' | 'FINAL_ATTACK' | 'COMPLETED';

export type StageStatus = 'NO_JOURNEY' | 'READY' | 'ACTIVE' | 'COMPLETED';

export interface DoomBlock {
  characterName: string;
  currentEnergy: number;
  maxEnergy: number;
  threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'DEFEATED';
  opponentAlignmentCode?: string;
  revealEventSequence?: number;
}

export interface LegalActionTarget {
  targetId: string;
  targetType: 'HERO' | 'TEAM' | 'ANTAGONIST';
  targetSide: 'PLAYER' | 'OPPONENT' | 'DOOM';
  actionId: string; // actionId opaco que vino de la lista legal
}

export interface GroupedAction {
  abilityId: string;
  actionCode: string;
  name?: string;
  actionId?: string; 
  targets: LegalActionTarget[];
}

export interface HeroActions {
  heroId: string;
  actions: GroupedAction[];
}

export interface FinalBattleEvent {
  sequence: number;
  turn: number;
  type: string;
  description: string;
  actorId?: string;
  targetId?: string;
}

export interface FinalBattleScreen {
  stageStatus: StageStatus;
  variant: FinalBattleVariant;
  turn: number;
  playerTeam: any;
  rivalTeam: any;
  doom?: DoomBlock;
  groupedActions: HeroActions[];
  events: FinalBattleEvent[];
  inventory?: any[];
}

export interface PlayActionPayload {
  type: 'START' | 'CHOOSE_ACTION' | 'ABANDON';
  actionId?: string;
}