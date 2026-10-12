import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AwardsService } from './awards.service';

@ApiTags('awards')
@Controller('results/awards')
export class AwardsController {
  constructor(private readonly awardsService: AwardsService) {}

  @Get()
  async getAwards(@Query('lang') lang = 'es') {
    return await this.awardsService.getAwardsAndStatistics(lang);
  }
}