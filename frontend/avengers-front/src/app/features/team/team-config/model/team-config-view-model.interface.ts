import { PageState } from '../../../../core/models/page-state.interface';
import { HeroRosterRoleEnum } from '../../hero-roster/model/hero-roster-role.enum';
import { CombatStrategy, TeamConfigApi, TeamMember } from './team-config-api.interface';

export interface TeamConfigDraft {
  members: TeamMember[];
  vacantSlots: boolean[];
  strategy: CombatStrategy;
}

export interface TeamConfigViewModel extends PageState {
  data: TeamConfigApi | null;
  draft: TeamConfigDraft | null;
  selectedHeroId: string | null;
  submitting: boolean;
  success: string | null;
  searchTerm: string;
  roleFilter: HeroRosterRoleEnum;
  lang: 'es' | 'en';
}