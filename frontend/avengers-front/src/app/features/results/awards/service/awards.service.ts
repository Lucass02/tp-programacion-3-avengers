import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AwardsService {
  private readonly apiUrl = 'http://localhost:4102/gameCore/results/awards';

  constructor(private readonly http: HttpClient) {}

  getAwards(lang: string = 'es'): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?lang=${lang}`);
  }
}