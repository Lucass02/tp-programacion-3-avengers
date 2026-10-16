import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsOptional, IsString, Matches } from 'class-validator';

export class GroupStageQueryRequest {
  @ApiPropertyOptional({
    example: 'C',
    description: 'Group to show. Defaults to the group of the Player Team.',
  })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @IsString()
  @Matches(/^[A-Z]$/)
  groupId?: string;
}