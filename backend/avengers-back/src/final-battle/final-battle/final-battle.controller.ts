import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { FinalBattleService } from './final-battle.service';
import { FinalBattleScreenModel } from './model/final-battle-screen.model';

@ApiTags('final-battle')
@Controller('final-stage')
export class FinalBattleController extends AbstractController {
  constructor(private readonly finalBattleService: FinalBattleService) {
    super();
  }

  @Get()
  @ApiOperation({
    summary:
      'Show the full state of the Final battle: teams, available actions, inventory and events.',
  })
  async getScreen(): Promise<ResponseObject<FinalBattleScreenModel>> {
    return this.createOkResponse(await this.finalBattleService.getScreen());
  }
}