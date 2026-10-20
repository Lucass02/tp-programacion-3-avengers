import { PageState } from '../../../../core/models/page-state.interface';
import { EncounterDataApi } from './encounter-api.interface';

export interface EncounterViewModel extends PageState {
  lang: 'es' | 'en';
  data: null | EncounterDataApi;
}