import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import {
  FinalBattleActionApi,
  FinalBattleCommandApi,
  FinalBattleDoomApi,
  FinalBattleEventApi,
  FinalBattleHeroApi,
  FinalBattleSideApi,
  FinalBattleStateApi,
  FinalBattleInventoryApi,
  FinalBattlePowerUpCatalogApi,
} from '../../basic/model/game-api/final-battle.model';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import {
  FinalActionGroupModel,
  FinalActionSide,
  FinalActionTargetType,
  FinalBattleScreenModel,
  FinalDoomModel,
  FinalEventModel,
  FinalHeroModel,
  FinalInventoryItemModel,
  FinalStatus,
  FinalTargetScope,
  FinalTeamModel,
  FinalVariant,
} from './model/final-battle-screen.model';
import { PlayFinalStageDto } from './dto/play-final-stage.dto';

const FINAL_BATTLE_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
    message: 'The Final is not available right now.',
  },
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
    message: 'The Final is not available right now.',
  },
};

const FINAL_BATTLE_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
  message: 'Unable to load the Final right now.',
};

// ---- Errores del POST (play) ----
const FINAL_BATTLE_PLAY_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.INVALID_FINAL_LIFECYCLE,
    message: 'The Final cannot process this command right now.',
  },
  [HttpStatus.UNPROCESSABLE_ENTITY]: {
    messageCode: ErrorCode.INVALID_FINAL_ACTION,
    message: 'The selected action is no longer available.',
  },
};

const FINAL_BATTLE_PLAY_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
  message: 'Unable to execute the Final command right now.',
};

interface NameCatalogs {
  heroes: Map<string, string>;
  teams: Map<string, string>;
  strategies: Map<string, string>;
}

interface ScreenParts {
  player: FinalTeamModel;
  opponent: FinalTeamModel;
  doom?: FinalBattleDoomApi;
  actions: FinalActionGroupModel[];
  events: FinalEventModel[];
  inventory: FinalInventoryItemModel[];
}

@Injectable()
export class FinalBattleService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getScreen(): Promise<FinalBattleScreenModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    try {
      // 1) El estado manda: de su status depende qué más tiene sentido pedir.
      const state = await this.game.finalBattleState(teamId, language);

      // 2) Todo lo que no depende entre sí se pide en paralelo.
      const [heroCatalog, journeyTeams, strategyCatalog, powerUpCatalog, inventory] =
        await Promise.all([
          this.game.heroes(language),
          this.game.currentTeams(teamId),
          this.game.strategyCatalog(teamId, language),
          this.game.powerUpCatalog(teamId, language),
          this.game.finalBattleInventory(teamId),
        ]);

      const names: NameCatalogs = {
        heroes: new Map(heroCatalog.heroes.map((hero) => [hero.id, hero.displayName])),
        teams: new Map(journeyTeams.teams.map((team) => [team.teamId, team.name])),
        strategies: new Map(strategyCatalog.strategies.map((s) => [s.code, s.label])),
      };

      // 3) Antes de START (READY) no hay combate: no se piden equipos, acciones ni eventos.
      if (state.status === 'READY') {
        return this.buildScreen(state, {
          player: this.emptyTeam(state.participants.playerTeamId, names),
          opponent: this.emptyTeam(state.participants.opponentTeamId, names),
          doom: state.doom,
          actions: [],
          events: [],
          inventory: this.toInventory(inventory, powerUpCatalog),
        });
      }

      const [teams, events] = await Promise.all([
        this.game.finalBattleTeams(teamId),
        this.game.finalBattleEvents(teamId, language),
      ]);

      // 4) Las acciones solo existen mientras hay una decisión pendiente.
      const actions =
        state.status === 'ACTIVE'
          ? (await this.game.finalBattleActions(teamId, language)).actions
          : [];

      return this.buildScreen(state, {
        player: this.toTeam(teams.player, names),
        opponent: this.toTeam(teams.opponent, names),
        doom: teams.doom ?? state.doom,
        actions: this.groupActions(actions),
        events: events.events.map((event) => this.toEvent(event)),
        inventory: this.toInventory(inventory, powerUpCatalog),
      });
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        FINAL_BATTLE_API_ERROR_STATUS_MAP,
        FINAL_BATTLE_API_ERROR_FALLBACK,
      );
    }
  }

  async play(request: PlayFinalStageDto): Promise<FinalBattleScreenModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;

    try {
      const command: FinalBattleCommandApi =
        request.type === 'CHOOSE_ACTION'
          ? { type: request.type, actionId: request.actionId }
          : { type: request.type };

      await this.game.playFinalBattle(teamId, command, language);
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        FINAL_BATTLE_PLAY_ERROR_STATUS_MAP,
        FINAL_BATTLE_PLAY_ERROR_FALLBACK,
      );
    }

    return this.getScreen();
  }

  private buildScreen(state: FinalBattleStateApi, parts: ScreenParts): FinalBattleScreenModel {
    return {
      attemptId: state.attemptId,
      variant: state.variant as FinalVariant,
      status: state.status as FinalStatus,
      phase: state.phase,
      phaseLabel: state.phaseLabel,
      normalTurn: state.normalTurn,
      turnState: state.turnState,
      completion: state.completion,
      player: parts.player,
      opponent: parts.opponent,
      doom: parts.doom ? this.toDoom(parts.doom) : null,
      opponentAlignmentCode: state.opponentAlignmentCode ?? null,
      revealEventSequence: state.revealEventSequence ?? null,
      actions: parts.actions,
      inventory: parts.inventory,
      events: parts.events,
    };
  }

  private toDoom(doom: FinalBattleDoomApi): FinalDoomModel {
    return {
      narrativeCharacterId: doom.narrativeCharacterId,
      currentEnergy: doom.currentEnergy,
      maximumEnergy: doom.maximumEnergy,
      threatLevelCode: doom.threatLevelCode,
    };
  }

  private toInventory(
    inventory: FinalBattleInventoryApi,
    powerUpCatalog: FinalBattlePowerUpCatalogApi,
  ): FinalInventoryItemModel[] {
    return inventory.items.map((item) => {
      const powerUp = powerUpCatalog.powerUps.find((p) => p.id === item.itemId);
      return {
        itemId: item.itemId,
        name: powerUp?.name ?? item.itemId,
        description: powerUp?.description ?? '',
        quantity: item.quantity,
        targetScope: (powerUp?.targetScope ?? null) as FinalTargetScope | null,
        legalUseContexts: item.legalUseContexts,
      };
    });
  }

  private emptyTeam(teamId: string, names: NameCatalogs): FinalTeamModel {
    return {
      teamId,
      teamName: names.teams.get(teamId) ?? teamId,
      leaderId: '',
      strategyCode: '',
      strategyLabel: '',
      synergyCode: '',
      teamActionsRemaining: 0,
      leaderAbilityUsesRemaining: 0,
      strategyChangesRemaining: 0,
      heroes: [],
      vacantActiveHeroIds: [],
    };
  }

  private toTeam(side: FinalBattleSideApi, names: NameCatalogs): FinalTeamModel {
    return {
      teamId: side.teamId,
      teamName: names.teams.get(side.teamId) ?? side.teamId,
      leaderId: side.leaderId,
      strategyCode: side.strategyCode,
      strategyLabel: names.strategies.get(side.strategyCode) ?? side.strategyCode,
      synergyCode: side.synergyCode,
      teamActionsRemaining: side.teamActionsRemaining,
      leaderAbilityUsesRemaining: side.leaderAbilityUsesRemaining,
      strategyChangesRemaining: side.strategyChangesRemaining,
      heroes: side.heroes.map((hero) => this.toHero(hero, side.leaderId, names)),
      vacantActiveHeroIds: side.vacantActiveHeroIds,
    };
  }

  private toHero(hero: FinalBattleHeroApi, leaderId: string, names: NameCatalogs): FinalHeroModel {
    return {
      heroId: hero.heroId,
      name: names.heroes.get(hero.heroId) ?? hero.heroId,
      isLeader: hero.heroId === leaderId,
      status: hero.status as FinalHeroModel['status'],
      condition: hero.condition,
      currentEnergy: hero.currentEnergy,
      maximumEnergy: hero.maximumEnergy,
      currentAbilityPoints: hero.currentAbilityPoints,
      maximumAbilityPoints: hero.maximumAbilityPoints,
      returnAtTurn: hero.returnAtTurn,
    };
  }

  /**
   * Agrupa las acciones que son "lo mismo" (mismo código, héroe, habilidad, ítem,
   * estrategia o cambio) y solo difieren en el objetivo. El actionId nunca se
   * interpreta: se copia tal cual en cada opción.
   */
  private groupActions(actions: FinalBattleActionApi[]): FinalActionGroupModel[] {
    const groups = new Map<string, FinalActionGroupModel>();
    for (const action of actions) {
      const groupKey = [
        action.actionCode,
        action.actorHeroId ?? '',
        action.abilityId ?? '',
        action.itemId ?? '',
        action.strategyCode ?? '',
        action.outgoingHeroId ?? '',
        action.incomingHeroId ?? '',
      ].join('|');

      let group = groups.get(groupKey);
      if (!group) {
        group = {
          groupKey,
          actionCode: action.actionCode,
          label: action.label,
          description: action.description,
          actorHeroId: action.actorHeroId ?? null,
          abilityId: action.abilityId ?? null,
          itemId: action.itemId ?? null,
          strategyCode: action.strategyCode ?? null,
          outgoingHeroId: action.outgoingHeroId ?? null,
          incomingHeroId: action.incomingHeroId ?? null,
          options: [],
        };
        groups.set(groupKey, group);
      }
      group.options.push({
        actionId: action.actionId,
        target: action.target
          ? {
              targetType: action.target.targetType as FinalActionTargetType,
              targetId: action.target.targetId,
              sideCode: action.target.sideCode as FinalActionSide,
            }
          : null,
        abilityPointCost: action.cost.abilityPoints,
      });
    }
    return [...groups.values()];
  }

  private toEvent(event: FinalBattleEventApi): FinalEventModel {
    return {
      sequence: event.sequence,
      turn: event.turn,
      phase: event.phase,
      eventCode: event.eventCode,
      messageCode: event.messageCode,
      // Las claves de `values` que nombran héroes todavía no están confirmadas (ver contrato).
      actorName: null,
      targetNames: [],
      values: event.values,
      narrativeLines: event.narrative?.lines ?? [],
    };
  }
}
