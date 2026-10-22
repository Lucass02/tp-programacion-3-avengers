import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AwardsController } from './awards/awards.controller';
import { AwardsService } from './awards/awards.service';

@Module({
  imports: [
    HttpModule, // <--- Agregar aquí
  ],
  controllers: [AwardsController],
  providers: [AwardsService],
})
export class ResultsModule {}