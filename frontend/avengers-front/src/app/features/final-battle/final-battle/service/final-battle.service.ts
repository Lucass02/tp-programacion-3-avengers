import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, finalize, tap, throwError } from 'rxjs';
import {
  FinalBattleScreen,
  PlayActionPayload,
  GroupedAction,
  LegalActionTarget
} from '../model/final-battle.model';

@Injectable({ providedIn: 'root' })
export class FinalBattleService {
  private screenSubject = new BehaviorSubject<FinalBattleScreen | null>(null);
  public screen$ = this.screenSubject.asObservable();

  public submitting = false;
  public errorMessage: string | null = null;

  // Estado de selección actual
  public selectedHeroId: string | null = null;
  public selectedAction: GroupedAction | null = null;
  public selectedTarget: LegalActionTarget | null = null;

  constructor(private http: HttpClient) {}

  public loadScreen(): Observable<FinalBattleScreen> {
    return this.http.get<FinalBattleScreen>('/api/gameCore/final-stage').pipe(
      tap((screen) => {
        this.screenSubject.next(screen);
        this.errorMessage = null;
      }),
      catchError((err) => this.handleError(err))
    );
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