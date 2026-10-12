import { PageState } from '../../../../core/models/page-state.interface';
import { TeamConfigApi } from './team-config-api.interface';

export interface TeamConfigViewModel extends PageState {
  data: TeamConfigApi | null;
}