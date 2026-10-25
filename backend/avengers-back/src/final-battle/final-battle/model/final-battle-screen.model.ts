export type FinalVariant = 'TOURNAMENT_FINAL' | 'DOOMSDAY' | 'COMPLETED';
export type FinalStatus = 'READY' | 'ACTIVE' | 'COMPLETED';
export type FinalHeroStatus = 'ACTIVE' | 'INACTIVE';
export type FinalCommandType = 'START' | 'CHOOSE_ACTION' | 'ABANDON';
export type FinalActionTargetType = 'HERO' | 'TEAM' | 'ANTAGONIST';
export type FinalActionSide = 'PLAYER' | 'OPPONENT' | 'DOOM';
export type FinalTargetScope = 'HERO' | 'TEAM';

export interface FinalHeroModel {
  heroId: string;
  name: string;
  isLeader: boolean;
  status: FinalHeroStatus;
  condition: string;
  currentEnergy: number;
  maximumEnergy: number;
  currentAbilityPoints: number;
  maximumAbilityPoints: number;
  returnAtTurn: number;
}

export interface FinalTeamModel {
  teamId: string;
  teamName: string;
  leaderId: string;
  strategyCode: string;
  strategyLabel: string;
  synergyCode: string;
  teamActionsRemaining: number;
  leaderAbilityUsesRemaining: number;
  strategyChangesRemaining: number;
  heroes: FinalHeroModel[];
  vacantActiveHeroIds: string[];
}

export interface FinalDoomModel {
  narrativeCharacterId: string;
  currentEnergy: number;
  maximumEnergy: number;
  threatLevelCode: string;
}

export interface FinalCompletionModel {
  outcomeCode: string;
  endingCode: string;
  terminalReasonCode: string | null;
  endingEventSequences: number[];
}

export interface FinalActionTargetModel {
  targetType: FinalActionTargetType;
  targetId: string;
  sideCode: FinalActionSide;
}

export interface FinalActionOptionModel {
  actionId: string;
  target: FinalActionTargetModel | null;
  abilityPointCost: number;
}

export interface FinalActionGroupModel {
  groupKey: string;
  actionCode: string;
  label: string;
  description: string;
  actorHeroId: string | null;
  abilityId: string | null;
  itemId: string | null;
  strategyCode: string | null;
  outgoingHeroId: string | null;
  incomingHeroId: string | null;
  options: FinalActionOptionModel[];
}

export interface FinalInventoryItemModel {
  itemId: string;
  name: string;
  description: string;
  quantity: number;
  targetScope: FinalTargetScope | null;
  legalUseContexts: string[];
}

export interface FinalNarrativeLineModel {
  lineSequence: number;
  type: string;
  speakerId: string | null;
  text: string;
}

export interface FinalEventModel {
  sequence: number;
  turn: number;
  phase: string;
  eventCode: string;
  messageCode: string;
  actorName: string | null;
  targetNames: string[];
  values: Record<string, string | number | string[]>;
  narrativeLines: FinalNarrativeLineModel[];
}

export interface FinalBattleScreenModel {
  attemptId: string;
  variant: FinalVariant;
  status: FinalStatus;
  phase: string;
  phaseLabel: string;
  normalTurn: number;
  turnState: string;
  completion: FinalCompletionModel | null;
  player: FinalTeamModel;
  opponent: FinalTeamModel;
  doom: FinalDoomModel | null;
  opponentAlignmentCode: string | null;
  revealEventSequence: number | null;
  actions: FinalActionGroupModel[];
  inventory: FinalInventoryItemModel[];
  events: FinalEventModel[];
}

// ----------------------------------------------------------------------------
// NOTA: PlayFinalStageRequestModel fue eliminado en B5 (R9).
//
// Exponía exactamente lo mismo que PlayFinalStageDto, y el DTO es la única
// fuente de verdad real porque es lo que valida el @Body() en el controller.
// Mantener el interface duplicado generaba confusión sobre cuál usar para
// tipar el request del POST /final-stage/play.
//
// El body del POST ahora se tipa con:
//   import { PlayFinalStageDto } from '../dto/play-final-stage.dto';
//
// Si en algún momento hace falta un tipo "documental" del request (ej. para
// el Frontend, tests o docs) se vuelve a agregar, pero por ahora el contrato vive
// en docs/r9/contrato.md y en el propio DTO.
// ----------------------------------------------------------------------------
