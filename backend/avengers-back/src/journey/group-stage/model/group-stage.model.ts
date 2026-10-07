import { GroupApi } from '../../../basic/model/game-api/journey-stages.model';

export interface GroupStageModel {
  attemptId: string;
  groups: GroupApi[];
}