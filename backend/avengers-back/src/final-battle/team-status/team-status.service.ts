import { Injectable } from '@nestjs/common';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { TeamStatusModel } from './model/team-status.model';

@Injectable()
export class TeamStatusService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getTeamStatus(): Promise<TeamStatusModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    const [stage, teams] = await Promise.all([
      this.game.finalStage(teamId, language),
      this.game.finalStageTeams(teamId),
    ]);
    return { stage, teams };
  }
}
