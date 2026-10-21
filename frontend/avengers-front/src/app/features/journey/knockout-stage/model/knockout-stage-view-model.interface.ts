import { PageState } from '../../../../core/models/page-state.interface';
import { KnockoutStageApi } from './knockout-stage-api.interface';

export interface KnockoutStageViewModel extends PageState {
  lang: 'es' | 'en';
  data: null | KnockoutStageApi;
}