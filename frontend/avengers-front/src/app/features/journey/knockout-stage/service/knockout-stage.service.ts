import { Injectable } from '@angular/core';
import { ApiService } from '../../../../core/services/api.service';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { AppContextService } from '../../../../core/services/app-context.service';
import { KnockoutStageViewModel } from '../model/knockout-stage-view-model.interface';
import { ApiError, toApiError } from '../../../../core/models/api-error.interface';
import { KnockoutStageApi } from '../model/knockout-stage-api.interface';

@Injectable({ providedIn: 'root' })
export class KnockoutStageService extends BaseApiService {
  private readonly pageState: KnockoutStageViewModel = {
      status: 'loading',
      error: null,
      errorCode: null,
      lang: 'en',
      data: null,
  }

  constructor(
    api: ApiService,
    private readonly appContextService: AppContextService,
    ) {
    super(api);
  }

  getViewModel(): KnockoutStageViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.pageState.lang = this.appContextService.getCurrentLang();
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;
    
    this.getData<KnockoutStageApi>('/journey/knockout-stage')
    .subscribe({
      next: (data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
      },
      error: (error) => {
        const apiError: ApiError = toApiError(error);
        this.pageState.status = 'error';
        this.pageState.error = apiError.message;
        this.pageState.errorCode = apiError.messageCode;
      },
    });
  }
}
