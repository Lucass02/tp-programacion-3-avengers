import { HttpStatus, Injectable } from '@nestjs/common';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GameApiService } from '../../basic/game-api.service';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { ErrorCode } from '../../basic/error/error-code.enum';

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

  async getHistory(): Promise<any> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;

    try {
      return await this.api.get<any>(`/teams/${teamId}/history`, { lang: language });
    } catch (error) {
      ErrorUtils.mapGameApiError(error, HISTORY_API_ERROR_STATUS_MAP, HISTORY_API_ERROR_FALLBACK);
    }
  }
}