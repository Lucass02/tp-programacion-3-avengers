import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { GroupStageService } from './group-stage.service';
import { GroupStageModel } from './model/group-stage.model';

@ApiTags('Group Stage')
@Controller('journey/group-stage')
export class GroupStageController extends AbstractController {
  constructor(private readonly groupStageService: GroupStageService) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'Read the group stage standings of the current Journey.' })
  async getGroupStage(): Promise<ResponseObject<GroupStageModel>> {
    return this.createOkResponse(await this.groupStageService.getGroupStage());
  }
}