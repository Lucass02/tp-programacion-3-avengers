import { PageState } from '../../../../core/models/page-state.interface';
import { GroupStageApi } from './group-stage-api.interface';

export interface GroupStageViewModel extends PageState {
  data: GroupStageApi | null;
  refreshing: boolean;
  refreshError: string | null;
}