import { ApplicationContextService } from '../../basic/services/application-context.service';
import { Injectable } from '@nestjs/common';

import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { LiveEventsModel } from './model/live-events.model';


@Injectable()
export class LiveEventsService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) { }


  async getLiveEvents(): Promise<LiveEventsModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    const [stage, events,] = await Promise.all([
      this.game.finalStage(teamId, language),
      this.game.finalStageEvents(teamId, language)
    ]);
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
        lines: event.narrative?.lines ?? [],
        values: {
          actorHeroId: event.values.actorHeroId,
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
}