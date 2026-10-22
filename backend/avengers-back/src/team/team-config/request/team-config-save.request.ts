import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsIn, IsString } from 'class-validator';
import { CombatStrategy } from '../../../basic/model/game-api/team-configuration.model';

export class TeamConfigSaveRequest {
  @ApiProperty({
    type: [String],
    example: ['cyclops', 'storm', 'wolverine', 'professor-x', 'iceman'],
  })
  @IsArray()
  @IsString({ each: true })
  companionIds!: string[];

  @ApiProperty({ type: [String], example: ['jean-grey', 'cyclops', 'storm'] })
  @IsArray()
  @IsString({ each: true })
  activeHeroIds!: string[];

  @ApiProperty({ enum: ['AGGRESSIVE', 'DEFENSIVE', 'BALANCED', 'PRAGMATIC'] })
  @IsIn(['AGGRESSIVE', 'DEFENSIVE', 'BALANCED', 'PRAGMATIC'])
  strategy!: CombatStrategy;
}