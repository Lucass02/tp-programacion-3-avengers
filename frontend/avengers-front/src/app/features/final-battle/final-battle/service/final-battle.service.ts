import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ApiService } from '../../../../core/services/api.service';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { AppContextService } from '../../../../core/services/app-context.service';
import { ApiError } from '../../../../core/models/api-error.interface';
import {
  FinalBattleViewModel,
  FinalBattleScreenModel,
  FinalActionGroupModel,
  FinalActionOptionModel,
  PlayFinalStageDto,
} from '../model/final-battle.model';

@Injectable({ providedIn: 'root' })
export class FinalBattleService extends BaseApiService {
  private readonly pageState: FinalBattleViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    lang: 'en',
    data: null,
    submitting: false,
  };

  public selectedHeroId: string | null = null;

  public selectedGroup: FinalActionGroupModel | null = null;

  public selectedOption: FinalActionOptionModel | null = null;

  constructor(
    api: ApiService,
    private readonly appContextService: AppContextService,
  ) {
    super(api);
  }

  getViewModel(): FinalBattleViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.pageState.lang = this.appContextService.getCurrentLang();
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;
    this.loadScreen().subscribe();
  }

  private loadScreen(): Observable<FinalBattleScreenModel> {
    return this.getData<FinalBattleScreenModel>('/final-stage').pipe(
      tap((data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
      }),
      catchError((apiError: ApiError) => {
        if (apiError.messageCode === 'JOURNEY_REQUIRED') {
          this.pageState.status = 'empty';
        } else {
          this.pageState.status = 'error';
          this.pageState.error = apiError.message;
          this.pageState.errorCode = apiError.messageCode;
        }
        return throwError(() => apiError);
      }),
    );
  }

  play(command: PlayFinalStageDto): Observable<FinalBattleScreenModel> {
    this.pageState.submitting = true;
    this.pageState.error = null;

    return this.postData<FinalBattleScreenModel>('/final-stage/play', command).pipe(
      tap((data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
        this.resetSelection();
        this.pageState.submitting = false;
      }),
      catchError((apiError: ApiError) => {
        this.pageState.submitting = false;

        if (apiError.messageCode === 'INVALID_FINAL_ACTION') {
          this.resetSelection();
        }

        if (
          apiError.messageCode === 'INVALID_LIFECYCLE' ||
          apiError.messageCode === 'INVALID_FINAL_ACTION'
        ) {
          const errorMsg = apiError.message;
          this.loadScreen().subscribe({
            next: () => {
              this.pageState.error = errorMsg;
            },
          });
        } else if (apiError.messageCode === 'JOURNEY_REQUIRED') {
          this.pageState.status = 'empty';
        } else {
          this.pageState.status = 'error';
          this.pageState.error = apiError.message;
          this.pageState.errorCode = apiError.messageCode;
        }

        return throwError(() => apiError);
      }),
    );
  }

  selectHero(heroId: string): void {
    if (this.pageState.submitting) {
      return;
    }
    this.selectedHeroId = heroId;
    this.selectedGroup = null;
    this.selectedOption = null;
  }

  selectActionGroup(group: FinalActionGroupModel): void {
    if (this.pageState.submitting) {
      return;
    }
    this.selectedGroup = group;
    this.selectedOption = null;
  }

  selectOption(opt: FinalActionOptionModel): void {
    if (this.pageState.submitting) {
      return;
    }
    this.selectedOption = opt;
  }

  resetSelection(): void {
    this.selectedHeroId = null;
    this.selectedGroup = null;
    this.selectedOption = null;
  }
}
