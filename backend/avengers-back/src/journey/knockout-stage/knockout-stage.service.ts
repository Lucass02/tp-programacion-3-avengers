import { Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { KnockoutStageApi } from 'src/basic/model/game-api/knockout-stage.model';

@Injectable()
export class KnockoutStageService {
  constructor(
      private readonly context: ApplicationContextService,
      private readonly game: GameFeatureApiService,
    ) {}
  
  async getKnockoutStage(): Promise<KnockoutStageApi> {

    const teamId = this.context.getCurrentTeamId();
    
    return this.game.knockoutStage(teamId);
  }
}