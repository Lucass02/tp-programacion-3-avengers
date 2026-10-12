import { Controller, Get } from '@nestjs/common';
import { AbstractController } from '../../basic/abstract.controller';
import { ResponseObject } from '../../basic/response-object.interface';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LiveEventsModel } from './model/live-events.model';
import { LiveEventsService } from './live-events.service';

@ApiTags('live-events')
@Controller('final-stage/events')
export class LiveEventsController extends AbstractController {
  constructor(private readonly liveEventsService: LiveEventsService) {
    super();
}
  @Get()
  @ApiOperation({
    summary: 'Show live events.',
  })
    async getLiveEvents(): Promise<ResponseObject<LiveEventsModel>> {
    return this.createOkResponse(await this.liveEventsService.getLiveEvents());
  }
  }