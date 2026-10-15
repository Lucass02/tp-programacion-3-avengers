import { Injectable } from '@angular/core';
import { Subscription, finalize } from 'rxjs';
import { toApiError } from '../../../../core/models/api-error.interface';
import { ApiService } from '../../../../core/services/api.service';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { GroupStageApi } from '../model/group-stage-api.interface';
import { GroupStageViewModel } from '../model/group-stage-view-model.interface';

@Injectable({ providedIn: 'root' })
export class GroupStageService extends BaseApiService {
  private readonly pageState: GroupStageViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    data: null,
    refreshing: false,
    refreshError: null,
  };

  private activeRequest: Subscription | null = null;

  constructor(api: ApiService) {
    super(api);
  }

  getViewModel(): GroupStageViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.cancelActiveRequest();
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;
    this.pageState.refreshing = false;
    this.pageState.refreshError = null;
    this.activeRequest = this.getData<GroupStageApi>('/journey/group-stage').subscribe({
      next: (data) => {
        this.pageState.data = data;
        this.pageState.status = data.groups.length ? 'data' : 'empty';
      },
      error: (error: unknown) => {
        const apiError = toApiError(error);
        this.pageState.status = 'error';
        this.pageState.error = apiError.message;
        this.pageState.errorCode = apiError.messageCode;
      },
    });
  }

  selectGroup(groupId: string): void {
    const current = this.pageState.data;
    if (!current || groupId === current.selectedGroupId) {
      return;
    }
    this.cancelActiveRequest();
    this.pageState.refreshing = true;
    this.pageState.refreshError = null;
    this.activeRequest = this.getData<GroupStageApi>('/journey/group-stage', { groupId })
      .pipe(
        finalize(() => {
          this.pageState.refreshing = false;
        }),
      )
      .subscribe({
        next: (data) => {
          this.pageState.data = data;
        },
        error: (error: unknown) => {
          this.pageState.refreshError = toApiError(error).message;
        },
      });
  }

  private cancelActiveRequest(): void {
    this.activeRequest?.unsubscribe();
    this.activeRequest = null;
  }
}