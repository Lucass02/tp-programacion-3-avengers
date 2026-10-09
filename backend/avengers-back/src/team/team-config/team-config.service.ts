import { Injectable } from '@nestjs/common';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { TeamConfigModel } from './model/team-config.model';

@Injectable()
export class TeamConfigService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getConfiguration(): Promise<TeamConfigModel> {
    const teamId = this.context.getCurrentTeamId();
    return this.game.configuration(teamId);
  }
}