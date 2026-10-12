import { Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';

@Injectable()
export class KnockoutStageService {
  constructor(
      private readonly context: ApplicationContextService,
      private readonly game: GameFeatureApiService,
    ) {}
  
  async getKnockoutStage(): Promise<any> {

    const teamId = this.context.getCurrentTeamId();
    
    return this.game.getKnockoutStage(teamId);
  }
}