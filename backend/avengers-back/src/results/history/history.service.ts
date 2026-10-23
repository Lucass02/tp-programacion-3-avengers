import { HttpStatus, Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameApiService } from '../../basic/game-api.service';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { HistoryApi, HistoryItemModel, HistoryModel } from './model/history.model';

const HISTORY_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.HERO_ROSTER_UNAVAILABLE,
    message: 'History is not available right now.',
  },
};

const HISTORY_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.HERO_ROSTER_UNAVAILABLE,
  message: 'Unable to load the history right now.',
};

@Injectable()
export class HistoryService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly api: GameApiService,
  ) {}

  async getHistory(): Promise<HistoryModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;

    try {
      const data = await this.api.get<HistoryApi>(`/teams/${teamId}/history`, {
        lang: language,
      });

      const items: HistoryItemModel[] = data.items
        .map((item) => ({
          attemptId: item.attemptId,
          createdAt: item.createdAt,
          completedAt: item.completedAt,
          strategyCode: item.spendingStrategyCode,
          outcomeCode: item.outcomeCode,
          endingCode: item.endingCode,
          opponentId: item.opponentFinalistId,
          opponentName: item.opponentFinalistName,
          endingSummary: item.endingSummary,
          victory: item.outcomeCode === 'VICTORY',
        }))
        .sort((a, b) =>
          (b.completedAt ?? b.createdAt).localeCompare(a.completedAt ?? a.createdAt),
        );

      const victories = items.filter((item) => item.victory).length;

      return {
        teamId: data.teamId,
        language: data.language,
        totalAttempts: items.length,
        victories,
        defeats: items.length - victories,
        items,
      };
    } catch (error) {
      ErrorUtils.mapGameApiError(error, HISTORY_API_ERROR_STATUS_MAP, HISTORY_API_ERROR_FALLBACK);
    }
  }
}