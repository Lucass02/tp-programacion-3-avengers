import { Injectable } from '@angular/core';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { ApiService } from '../../../../core/services/api.service';
import { LiveEventsViewModel } from '../model/live-events-view-model.interface';
import { LiveEventsApi } from '../model/live-events-api.interface';
import { ApiError, toApiError } from '../../../../core/models/api-error.interface';


@Injectable({ providedIn: 'root' })
export class LiveEventsService extends BaseApiService {
  private readonly pageState: LiveEventsViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    data: null,
  };

  constructor(
    api: ApiService,
  ) {
    super(api);
  }
  getViewModel(): LiveEventsViewModel {
    return this.pageState;
  }
  initialize(): void {
    this.load(true);
  }

  refresh(): void {
    this.load(false);
  }
  private load(showLoading: boolean): void {
    if (showLoading) {
      this.pageState.status = 'loading';
    }
    this.pageState.error = null;
    this.pageState.errorCode = null;

    this.getData<LiveEventsApi>('/final-stage/events').subscribe({
      next: (data) => {
        this.pageState.data = data;
        this.pageState.status = data.events.length ? 'data' : 'empty';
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
