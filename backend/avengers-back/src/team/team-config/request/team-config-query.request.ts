import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import {
  HERO_ROSTER_ROLE_CODES,
  HeroRosterRole,
} from '../../hero-roster/request/hero-roster-query.request';

export class TeamConfigQueryRequest {
  @ApiPropertyOptional({
    example: 'storm',
    maxLength: 60,
    description: 'Search catalog Hero display names or canonical ids.',
  })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MaxLength(60)
  searchTerm?: string;

  @ApiPropertyOptional({ enum: HERO_ROSTER_ROLE_CODES, default: 'ALL' })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @IsIn(HERO_ROSTER_ROLE_CODES)
  role?: HeroRosterRole;
}