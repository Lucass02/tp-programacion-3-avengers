import { Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { EncounterApi, EncountersApi, KnockoutStageApiProcessed } from 'src/basic/model/game-api/knockout-stage.model';

@Injectable()
export class KnockoutStageService {
  constructor(
      private readonly context: ApplicationContextService,
      private readonly game: GameFeatureApiService,
    ) {}
  
  async getKnockoutStage(): Promise<KnockoutStageApiProcessed> {

    const teamId = this.context.getCurrentTeamId();
    const resultsTuple = await Promise.all([
      this.game.knockoutStage(teamId),
      this.getEncounters()
    ]);

    const apiResult: KnockoutStageApiProcessed = {
      attemptId: resultsTuple[0].attemptId,
      groupStage: resultsTuple[0].groupStage,
      knockout: resultsTuple[0].knockout,
      finalists: resultsTuple[0].finalists,
      encounters: resultsTuple[1]
    }
    
    return apiResult;
  }

  async getEncounters(): Promise<EncountersApi> {
    const teamId = this.context.getCurrentTeamId();

    const stageIds = [ 'round-of-16', 'quarterfinal', 'semifinal'] as const;
    const promises = [
        this.game.currentEncounters(teamId, "round-of-16"),
        this.game.currentEncounters(teamId, "quarterfinal"),
        this.game.currentEncounters(teamId, "semifinal"),
    ]

    const results = await Promise.all(promises);

    const apiResult: EncountersApi = {
        attemptId: results[0].attemptId,
        encounters: Object.fromEntries(
            stageIds.map((stageId, index) => [stageId, results[index].encounters] as const)
        ) as Record<string, EncounterApi[]>
    }

    return apiResult;
  }
}