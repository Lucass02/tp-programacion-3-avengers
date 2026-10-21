import { PageState } from '../../../../core/models/page-state.interface';
import { HeroRosterRoleEnum } from '../../hero-roster/model/hero-roster-role.enum';
import { TeamConfigApi } from './team-config-api.interface';

export interface TeamConfigViewModel extends PageState {
  data: TeamConfigApi | null;
  searchTerm: string;
  roleFilter: HeroRosterRoleEnum;
  lang: 'es' | 'en';
}