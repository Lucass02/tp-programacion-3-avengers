import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

export interface AwardCardDto {
  awardType: string;
  title: string;
  heroId: string | null;
  heroName: string | null;
  heroPortrait: string | null;
  metricLabel: string | null;
  metricValue: string | number | null;
  reason: string | null;
}

export interface AwardsResponseDto {
  available: boolean;
  state: 'AVAILABLE' | 'INCOMPLETE' | 'NO_JOURNEY' | 'NO_AWARDS' | 'ERROR';
  message?: string;
  outcome?: string;
  summary?: {
    totalEncounters?: number;
    wins?: number;
    losses?: number;
    totalDamageDealt?: number;
    totalDamageTaken?: number;
    rewardPoints?: number;
    finalBattle?: any;
  };
  awards: AwardCardDto[];
}

@Injectable()
export class AwardsService {
  private readonly logger = new Logger(AwardsService.name);
  private readonly teamId = process.env.TEAM_ID || 'jean-grey';
  private readonly gameApiUrl = process.env.GAME_API_BASE_URL || 'http://localhost:5102/game';

  constructor(private readonly httpService: HttpService) {}

  async getAwardsAndStatistics(lang: string = 'es'): Promise<AwardsResponseDto> {
    try {
      
      const journeyUrl = `${this.gameApiUrl}/teams/${this.teamId}/journeys/current?lang=${lang}`;
      let journeyRes;
      try {
        journeyRes = await firstValueFrom(this.httpService.get(journeyUrl));
      } catch (err: any) {
        if (err.response?.status === 404 || err.response?.status === 409) {
          return {
            available: false,
            state: 'NO_JOURNEY',
            message: 'No hay un Journey activo o registrado para este equipo.',
            awards: [],
          };
        }
        throw err;
      }

      const journeyData = journeyRes.data?.data;
      const isTerminal =
        journeyData?.status === 'COMPLETED' ||
        journeyData?.status === 'FINISHED' ||
        journeyData?.finalBattle?.status === 'COMPLETED' ||
        ['VICTORY', 'DEFEAT', 'ABANDONED'].includes(journeyData?.outcome);

      
      if (!isTerminal && journeyData?.status !== 'COMPLETED') {
        return {
          available: false,
          state: 'INCOMPLETE',
          message: 'El Journey actual aún no ha finalizado la Batalla Final.',
          outcome: journeyData?.outcome || journeyData?.status || 'EN_PROGRESO',
          summary: {
            totalEncounters: journeyData?.encounters?.length || 0,
            rewardPoints: journeyData?.rewardPoints || 0,
          },
          awards: [],
        };
      }

      
      const statsUrl = `${this.gameApiUrl}/teams/${this.teamId}/journeys/current/statistics?lang=${lang}`;
      let statsRes;
      try {
        statsRes = await firstValueFrom(this.httpService.get(statsUrl));
      } catch (err: any) {
        if (err.response?.status === 404 || err.response?.status === 409) {
          return {
            available: false,
            state: 'INCOMPLETE',
            message: 'Las estadísticas y premios oficiales no están disponibles todavía.',
            outcome: journeyData?.outcome,
            awards: [],
          };
        }
        throw err;
      }

      const statsData = statsRes.data?.data || {};

      
      const heroesMap = new Map<string, any>();
      try {
        const heroesUrl = `${this.gameApiUrl}/heroes?lang=${lang}`;
        const heroesRes = await firstValueFrom(this.httpService.get(heroesUrl));
        const heroesList = heroesRes.data?.data?.items || heroesRes.data?.data || [];
        if (Array.isArray(heroesList)) {
          heroesList.forEach((h: any) => heroesMap.set(h.id, h));
        }
      } catch (e) {
        this.logger.warn('No se pudo cargar el catálogo de héroes para portraits:', e);
      }

      
      const rawAwards = statsData.awards || statsData.items || [];
      const awards: AwardCardDto[] = rawAwards.map((item: any) => {
        const heroInfo = item.heroId ? heroesMap.get(item.heroId) : null;
        return {
          awardType: item.awardType || item.id || 'AWARD',
          title: item.title || item.name || item.awardType || 'Premio de Honor',
          heroId: item.heroId || null,
          heroName: heroInfo?.name || item.heroName || item.heroId || null,
          heroPortrait: heroInfo?.portraitUrl || heroInfo?.imageUrl || null,
          metricLabel: item.metricLabel || item.metric || null,
          metricValue: item.metricValue ?? item.value ?? null,
          reason: item.reason || item.description || null,
        };
      });

      return {
        available: true,
        state: awards.length > 0 ? 'AVAILABLE' : 'NO_AWARDS',
        outcome: statsData.outcome || journeyData?.outcome || 'FINALIZADO',
        summary: {
          totalEncounters: statsData.totalEncounters ?? statsData.encountersCount ?? journeyData?.encounters?.length,
          wins: statsData.wins ?? statsData.victories ?? 0,
          losses: statsData.losses ?? statsData.defeats ?? 0,
          totalDamageDealt: statsData.totalDamageDealt ?? statsData.damageDealt ?? 0,
          totalDamageTaken: statsData.totalDamageTaken ?? statsData.damageTaken ?? 0,
          rewardPoints: statsData.rewardPoints ?? journeyData?.rewardPoints ?? 0,
          finalBattle: statsData.finalBattle ?? journeyData?.finalBattle,
        },
        awards,
      };
    } catch (error: any) {
      this.logger.error('Error al resolver Estadísticas y Premios:', error.message);
      return {
        available: false,
        state: 'ERROR',
        message: 'Ocurrió un error al consultar los datos con la Game API.',
        awards: [],
      };
    }
  }
}