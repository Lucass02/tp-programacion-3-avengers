import { Controller, Get, Query } from '@nestjs/common';
import { AwardsService } from './awards.service';

@Controller('results/awards')
export class AwardsController {
  constructor(private readonly awardsService: AwardsService) {}

  @Get()
  async getAwards(@Query('lang') lang: string = 'es') {
    return this.awardsService.getAwardsAndStatistics(lang);
  }
}