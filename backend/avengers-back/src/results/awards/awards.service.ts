import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AwardsService {
  private readonly teamId = process.env.TEAM_ID || 'jean-grey';
  private readonly gameApiUrl = process.env.GAME_API_BASE_URL || 'http://localhost:5102/game';

  constructor(private readonly httpService: HttpService) {}

  async getAwardsAndStatistics(lang: string = 'es') {
    const url = `${this.gameApiUrl}/teams/${this.teamId}/history?lang=${lang}`;
    const response = await firstValueFrom(this.httpService.get(url));
    return response.data;
  }
}