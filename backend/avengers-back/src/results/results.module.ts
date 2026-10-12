import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AwardsController } from './awards/awards.controller';
import { AwardsService } from './awards/awards.service';
import { HistoryController } from './history/history.controller';
import { HistoryService } from './history/history.service';

@Module({
  imports: [HttpModule],
  controllers: [AwardsController, HistoryController],
  providers: [AwardsService, HistoryService],
  exports: [AwardsService],
})
export class ResultsModule {}