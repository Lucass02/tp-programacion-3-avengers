import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError, finalize, tap } from 'rxjs/operators';
import { 
  FinalBattleScreen, 
  FinalBattleOption, 
  FinalBattleActionGroup 
} from '../model/final-battle.model';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  responseMessage?: {
    messageCode: string;
    message: string;
  };
}

@Injectable({ providedIn: 'root' })
export class FinalBattleService {
  private screenSubject = new BehaviorSubject<FinalBattleScreen | null>(null);
  public screen$ = this.screenSubject.asObservable();

  public isNoJourney = false;
  public submitting = false;
  public errorMessage: string | null = null;

  // Estado de selección usando la estructura del nuevo contrato
  public selectedHeroId: string | null = null;
  public selectedGroup: FinalBattleActionGroup | null = null;
  public selectedOption: FinalBattleOption | null = null;

  constructor(private http: HttpClient) {}

  public get currentScreen(): FinalBattleScreen | null {
    return this.screenSubject.value;
  }

  public loadScreen(): Observable<FinalBattleScreen> {
    this.errorMessage = null;
    return this.http.get<ApiResponse<FinalBattleScreen>>('/api/gameCore/final-stage').pipe(
      map(res => res.data), // Desempaqueta { success, data }
      tap(screen => {
        this.isNoJourney = false;
        this.screenSubject.next(screen);
      }),
      catchError((err: HttpErrorResponse) => {
        this.handleError(err);
        return throwError(() => err);
      })
    );
  }

  public play(actionId: string): Observable<FinalBattleScreen> {
    this.submitting = true;
    this.errorMessage = null;

    return this.http.post<ApiResponse<FinalBattleScreen>>(
      '/api/gameCore/final-stage/play',
      { actionId }
    ).pipe(
      map(res => res.data),
      tap(refreshedScreen => {
        this.screenSubject.next(refreshedScreen);
        this.resetSelection();
      }),
      catchError((err: HttpErrorResponse) => {
        this.resetSelection();
        const messageCode = err.error?.responseMessage?.messageCode;
        // Solo recarga ante 409/422 si NO es JOURNEY_REQUIRED
        if ((err.status === 409 || err.status === 422) && messageCode !== 'JOURNEY_REQUIRED') {
          this.loadScreen().subscribe();
        }
        this.handleError(err);
        return throwError(() => err);
      }),
      finalize(() => {
        this.submitting = false;
      })
    );
  }

  public selectHero(heroId: string): void {
    if (this.submitting) return;
    this.selectedHeroId = heroId;
    this.selectedGroup = null;
    this.selectedOption = null;
  }

  public selectActionGroup(group: FinalBattleActionGroup): void {
    if (this.submitting) return;
    this.selectedGroup = group;
    this.selectedOption = null;
  }

  public selectOption(opt: FinalBattleOption): void {
    if (this.submitting) return;
    this.selectedOption = opt;
  }

  public resetSelection(): void {
    this.selectedHeroId = null;
    this.selectedGroup = null;
    this.selectedOption = null;
  }

  private handleError(err: HttpErrorResponse): void {
    const msg = err.error?.responseMessage?.message || err.error?.message || 'Error en la operación';
    const code = err.error?.responseMessage?.messageCode;

    if (err.status === 409 && code === 'JOURNEY_REQUIRED') {
      this.isNoJourney = true;
      this.errorMessage = null;
    } else {
      this.errorMessage = msg;
    }
  }
}