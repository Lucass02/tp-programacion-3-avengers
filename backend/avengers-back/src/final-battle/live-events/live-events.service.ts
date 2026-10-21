import { ApplicationContextService } from '../../basic/services/application-context.service';
import { Injectable, HttpStatus } from '@nestjs/common';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { LiveEventsModel } from './model/live-events.model';

const LIVE_EVENTS_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
    message: 'Live Events are not available right now.',
  },
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
    message: 'Live Events are not available right now.',
  },
};

const LIVE_EVENTS_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.FINAL_STAGE_UNAVAILABLE,
  message: 'Unable to load the live events right now.',
};


@Injectable()
export class LiveEventsService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) { }


  async getLiveEvents(): Promise<LiveEventsModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    try {
      const [stage, events, catalog] = await Promise.all([
        this.game.finalStage(teamId, language),
        this.game.finalStageEvents(teamId, language),
        this.game.heroes(language)
      ]);
      const heroNames = new Map(catalog.heroes.map((hero) => [hero.id, hero.displayName]));
      return {
        status: stage.status,
        outcomeCode: stage.completion?.outcomeCode ?? null,
        phaseLabel: stage.phaseLabel,
        normalTurn: stage.normalTurn,
        turnState: stage.turnState,
        events: events.events.map((event) => ({
          sequence: event.sequence,
          turn: event.turn,
          phase: event.phase,
          eventCode: event.eventCode,
          messageCode: event.messageCode,
          lines: (event.narrative?.lines ?? []).map((line) => ({
            type: line.type,
            speakerId: line.speakerId,
            speakerName: this.heroName(line.speakerId ?? undefined, heroNames),
            text: line.text,
            lineSequence: line.lineSequence,
          })),
          values: {
            actorName: this.heroName(event.values.actorHeroId, heroNames),
            actorHeroId: event.values.actorHeroId,
            targetName: this.heroName(event.values.targetId, heroNames),
            targetId: event.values.targetId,
            amount: event.values.amount,
            damage: event.values.damage,
            healing: event.values.healing,
            apChange: event.values.apChange,
            abilityPoints: event.values.abilityPoints,
            actionName: event.values.actionName,
          }
        })),
      };
    }
    catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        LIVE_EVENTS_API_ERROR_STATUS_MAP,
        LIVE_EVENTS_API_ERROR_FALLBACK,
      );
    }
  }
  private heroName(id: string | undefined, names: Map<string, string>): string | undefined {
    if (!id) {
      return undefined;
    }
    return names.get(id) ?? id;
  }
}