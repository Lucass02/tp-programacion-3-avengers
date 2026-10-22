import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { TeamConfigModel } from './model/team-config.model';
import { TeamConfigQueryRequest } from './request/team-config-query.request';
import { TeamConfigSaveRequest } from './request/team-config-save.request';
import { TeamConfigService } from './team-config.service';

@ApiTags('team-config')
@Controller('my-team/configuration')
export class TeamConfigController extends AbstractController {
  constructor(private readonly teamConfigService: TeamConfigService) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'Read the current configuration of the assigned Team.' })
  async getConfiguration(
    @Query() request: TeamConfigQueryRequest,
  ): Promise<ResponseObject<TeamConfigModel>> {
    return this.createOkResponse(await this.teamConfigService.getConfiguration(request));
  }

  @Put()
  @ApiOperation({ summary: 'Save the Team configuration and return the refreshed screen.' })
  async saveConfiguration(
    @Body() request: TeamConfigSaveRequest,
    @Query() query: TeamConfigQueryRequest,
  ): Promise<ResponseObject<TeamConfigModel>> {
    return this.createOkResponse(await this.teamConfigService.saveConfiguration(request, query));
  }

}