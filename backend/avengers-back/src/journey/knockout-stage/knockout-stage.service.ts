import { Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import {
  EncounterApi,
  EncountersApi,
  KnockoutStageApiProcessed,
} from 'src/basic/model/game-api/knockout-stage.model';

@Injectable()
export class KnockoutStageService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getKnockoutStage(): Promise<KnockoutStageApiProcessed> {
    const teamId = this.context.getCurrentTeamId();

    const [stage, encounters, teamNames] = await Promise.all([
      this.game.knockoutStage(teamId),
      this.getEncounters(),
      this.getTeamNames(teamId).catch(() => ({} as Record<string, string>)),
    ]);

    const apiResult: KnockoutStageApiProcessed = {
      attemptId: stage.attemptId,
      groupStage: stage.groupStage,
      knockout: stage.knockout,
      finalists: stage.finalists,
      encounters,
      teamNames,
    };

    return apiResult;
  }

  async getEncounters(): Promise<EncountersApi> {
    const teamId = this.context.getCurrentTeamId();

    const stageIds = ['round-of-16', 'quarterfinal', 'semifinal'] as const;
    const promises = stageIds.map((stageId) => this.game.currentEncounters(teamId, stageId));

    const results = await Promise.all(promises);

    const apiResult: EncountersApi = {
      attemptId: results[0].attemptId,
      encounters: Object.fromEntries(
        stageIds.map((stageId, index) => [stageId, results[index].encounters] as const),
      ) as Record<string, EncounterApi[]>,
    };

    return apiResult;
  }

  async getTeamNames(teamId: string): Promise<Record<string, string>> {
    const { teams } = await this.game.currentTeams(teamId);

    return Object.fromEntries(teams.map((team) => [team.teamId, team.name] as const));
  }
}
