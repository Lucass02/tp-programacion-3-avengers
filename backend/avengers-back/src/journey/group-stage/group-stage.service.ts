import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { GroupStageModel } from './model/group-stage.model';

const GROUP_STAGE_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
    message: 'Group stage is not available right now.',
  },
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
    message: 'Group stage is not available right now.',
  },
};

const GROUP_STAGE_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
  message: 'Unable to load the group stage right now.',
};

@Injectable()
export class GroupStageService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getGroupStage(): Promise<GroupStageModel> {
    const teamId = this.context.getCurrentTeamId();
    try {
      const stages = await this.game.currentStages(teamId);
      return { attemptId: stages.attemptId, groups: stages.groupStage.groups };
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        GROUP_STAGE_API_ERROR_STATUS_MAP,
        GROUP_STAGE_API_ERROR_FALLBACK,
      );
    }
  }
}