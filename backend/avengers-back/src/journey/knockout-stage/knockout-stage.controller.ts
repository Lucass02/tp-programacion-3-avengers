import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { KnockoutStageService } from './knockout-stage.service';
import { ResponseObject } from 'src/basic/response-object.interface';
import { AbstractController } from 'src/basic/abstract.controller';
import { KnockoutStageApi } from 'src/basic/model/game-api/knockout-stage.model';


@ApiTags('knockout-stage')
@Controller('journey/knockout-stage')
export class KnockoutStageController extends AbstractController {
  constructor(private readonly knockoutStageService: KnockoutStageService) 
  {
    super();
  }

    @Get()
    @ApiOperation({
      summary: 'Get the matchups for the knockout stage.',
    })
    async getKnockoutStage(): Promise<ResponseObject<KnockoutStageApi>> 
    {
      const data = await this.knockoutStageService.getKnockoutStage();
      return this.createOkResponse(data);
    }
}