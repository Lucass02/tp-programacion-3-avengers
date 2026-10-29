import { Injectable } from '@angular/core';
import { EMPTY, Observable } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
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

const STALE_STATE_ERROR_CODES: readonly string[] = ['INVALID_LIFECYCLE', 'INVALID_FINAL_ACTION'];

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
    this.resetSelection();
    this.pageState.lang = this.appContextService.getCurrentLang();
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;
    this.loadScreen().subscribe();
  }

  clearError(): void {
    this.pageState.error = null;
    this.pageState.errorCode = null;
  }

  private loadScreen(): Observable<FinalBattleScreenModel> {
    return this.getData<FinalBattleScreenModel>('/final-stage').pipe(
      tap((data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
      }),
      catchError((apiError: ApiError) => {
        this.applyBlockingError(apiError);
        return EMPTY;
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
      }),
      catchError((apiError: ApiError) => {
        this.resetSelection();

        if (STALE_STATE_ERROR_CODES.includes(apiError.messageCode ?? '')) {
          return this.loadScreen().pipe(
            tap(() => {
              this.pageState.error = apiError.message;
            }),
          );
        }

        this.applyBlockingError(apiError);
        return EMPTY;
      }),
      finalize(() => {
        this.pageState.submitting = false;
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

  private applyBlockingError(apiError: ApiError): void {
    if (apiError.messageCode === 'JOURNEY_REQUIRED') {
      this.pageState.status = 'empty';
      return;
    }
    this.pageState.status = 'error';
    this.pageState.error = apiError.message;
    this.pageState.errorCode = apiError.messageCode;
  }
}
