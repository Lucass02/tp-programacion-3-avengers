import { PageState } from '../../../../core/models/page-state.interface';
import { TeamStatusApi } from './team-status-api.interface';

export interface TeamStatusViewModel extends PageState {
  data: TeamStatusApi | null;
}