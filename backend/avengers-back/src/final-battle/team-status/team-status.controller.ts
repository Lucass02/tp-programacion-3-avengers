import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { TeamStatusModel } from './model/team-status.model';
import { TeamStatusService } from './team-status.service';

@ApiTags('team-status')
@Controller('final-stage/status')
export class TeamStatusController extends AbstractController {
  constructor(private readonly teamstatusService: TeamStatusService) {
    super();
  }

  @Get()
  @ApiOperation({
    summary: 'Show the public tactical status of both teams in the Final.',
  })
  async getTeamStatus(): Promise<ResponseObject<TeamStatusModel>> {
    return this.createOkResponse(await this.teamstatusService.getTeamStatus());
  }
}