import { FinalStageApi } from '../../../basic/model/game-api/final-stage.model';
import { FinalStageTeamsApi } from '../../../basic/model/game-api/final-stage-teams.model';

export interface TeamStatusModel {
  stage: FinalStageApi;
  teams: FinalStageTeamsApi | null;
}