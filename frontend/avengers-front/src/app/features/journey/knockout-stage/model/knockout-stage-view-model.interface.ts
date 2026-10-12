import { PageState } from '../../../../core/models/page-state.interface';

export interface KnockoutStageViewModel extends PageState {
  lang: 'es' | 'en';
  data: null | any;
}