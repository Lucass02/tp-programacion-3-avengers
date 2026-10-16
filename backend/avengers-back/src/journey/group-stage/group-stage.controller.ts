import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { GroupStageService } from './group-stage.service';
import { GroupStageModel } from './model/group-stage.model';
import { GroupStageQueryRequest } from './request/group-stage-query.request';

@ApiTags('Group Stage')
@Controller('journey/group-stage')
export class GroupStageController extends AbstractController {
  constructor(private readonly groupStageService: GroupStageService) {
    super();
  }

  @Get()
  @ApiOperation({
    summary: 'Read the group stage standings and the encounters of one group of the current Journey.',
  })
  async getGroupStage(
    @Query() request: GroupStageQueryRequest,
  ): Promise<ResponseObject<GroupStageModel>> {
    return this.createOkResponse(await this.groupStageService.getGroupStage(request.groupId));
  }
}