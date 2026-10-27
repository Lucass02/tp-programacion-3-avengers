import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, finalize, of, tap, throwError } from 'rxjs';
import {
  FinalBattleScreen,
  PlayActionPayload,
  GroupedAction,
  LegalActionTarget
} from '../model/final-battle.model';
import { MOCK_SCREEN_ACTIVE } from '../model/screen-mock';

const activeScreenData: any = {
  ...(MOCK_SCREEN_ACTIVE as any).data,
  stageStatus: (MOCK_SCREEN_ACTIVE as any).data?.status || 'ACTIVE'
};


@Injectable({ providedIn: 'root' })
export class FinalBattleService {
 private screenSubject = new BehaviorSubject<FinalBattleScreen | null>(activeScreenData);
  public screen$ = this.screenSubject.asObservable();

  public get currentScreen(): FinalBattleScreen | null {
    return this.screenSubject.value;
  }

  public submitting = false;
  public errorMessage: string | null = null;

  // Estado de selección actual
  public selectedHeroId: string | null = null;
  public selectedAction: GroupedAction | null = null;
  public selectedTarget: LegalActionTarget | null = null;

  constructor(private http: HttpClient) {}

  public loadScreen(): Observable<FinalBattleScreen> {
  this.errorMessage = null;
  this.screenSubject.next(activeScreenData);
  return of(activeScreenData);
}

  public play(payload: PlayActionPayload): Observable<FinalBattleScreen> {
    this.submitting = true;
    this.errorMessage = null;

    return this.http.post<FinalBattleScreen>('/api/gameCore/final-stage/play', payload).pipe(
      tap((refreshedScreen) => {
        this.screenSubject.next(refreshedScreen);
        this.resetSelection();
      }),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 409 || err.status === 422) {
          this.resetSelection();
          this.loadScreen().subscribe();
        }
        return this.handleError(err);
      }),
      finalize(() => {
        this.submitting = false;
      })
    );
  }

  public selectHero(heroId: string): void {
    if (this.submitting) return;
    this.selectedHeroId = heroId;
    this.selectedAction = null;
    this.selectedTarget = null;
  }

  public selectAction(action: GroupedAction): void {
    if (this.submitting) return;
    this.selectedAction = action;
    this.selectedTarget = null;
  }

  public selectTarget(target: LegalActionTarget): void {
    if (this.submitting) return;
    this.selectedTarget = target;
  }

  public resetSelection(): void {
    this.selectedHeroId = null;
    this.selectedAction = null;
    this.selectedTarget = null;
  }

  private handleError(error: HttpErrorResponse) {
    this.errorMessage = error.error?.message || 'Error en la comunicación con el servidor.';
    return throwError(() => error);
  }
}