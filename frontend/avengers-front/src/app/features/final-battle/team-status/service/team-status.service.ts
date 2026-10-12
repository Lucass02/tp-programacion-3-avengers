import { Injectable } from '@angular/core';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { ApiService } from '../../../../core/services/api.service';
import { ApiError, toApiError } from '../../../../core/models/api-error.interface';
import { TeamStatusApi } from '../model/team-status-api.interface';
import { TeamStatusViewModel } from '../model/team-status-view-model.interface';

@Injectable({ providedIn: 'root' })
export class TeamStatusService extends BaseApiService {
  private readonly pageState: TeamStatusViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    data: null,
  };

  constructor(api: ApiService) {
    super(api);
  }

  getViewModel(): TeamStatusViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;

    this.getData<TeamStatusApi>('/final-stage/status').subscribe({
      next: (data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
      },
      error: (error: unknown) => {
        const apiError: ApiError = toApiError(error);
        this.pageState.status = 'error';
        this.pageState.error = apiError.message;
        this.pageState.errorCode = apiError.messageCode;
      },
    });
  }
}