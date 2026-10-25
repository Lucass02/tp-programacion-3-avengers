import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import { TeamConfigModel } from './model/team-config.model';
import { TeamConfigQueryRequest } from './request/team-config-query.request';
import { TeamConfigSaveRequest } from './request/team-config-save.request';

const TEAM_CONFIG_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.TEAM_CONFIGURATION_UNAVAILABLE,
    message: 'Team configuration is not available right now.',
  },
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.TEAM_CONFIGURATION_UNAVAILABLE,
    message: 'Team configuration is not available right now.',
  },
};

const TEAM_CONFIG_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.TEAM_CONFIGURATION_UNAVAILABLE,
  message: 'Unable to load the team configuration right now.',
};

const TEAM_CONFIG_SAVE_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.TEAM_CONFIGURATION_UNAVAILABLE,
  message: 'Unable to save the team configuration right now.',
};

@Injectable()
export class TeamConfigService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getConfiguration(
  request: TeamConfigQueryRequest,
  receipt?: TeamConfigModel['receipt'],): Promise<TeamConfigModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    const searchTerm = request.searchTerm?.trim() ?? '';
    const normalizedSearchTerm = searchTerm.toLocaleLowerCase();
    const role = request.role ?? 'ALL';

    try {
      const [configuration, heroCatalog, strategyCatalog] = await Promise.all([
        this.game.configuration(teamId),
        this.game.heroes(language),
        this.game.strategies(language),
      ]);
      const { leaderId, companionIds, activeHeroIds, strategy } = configuration.configuration;
      const memberIds = [leaderId, ...companionIds];

      const members = memberIds.map((heroId) => {
        const hero = heroCatalog.heroes.find((item) => item.id === heroId);
        return {
          heroId,
          displayName: hero?.displayName ?? heroId,
          primaryRole: hero?.roles.primary ?? '',
          isLeader: heroId === leaderId,
          isActive: activeHeroIds.includes(heroId),
        };
      });

      const catalog = heroCatalog.heroes.map((hero) => ({
        heroId: hero.id,
        displayName: hero.displayName,
        primaryRole: hero.roles.primary,
        secondaryRole: hero.roles.secondary,
        eligibility: hero.eligibility,
        inTeam: memberIds.includes(hero.id),
      }));

      const filteredCatalog = catalog.filter((hero) => {
        const matchesSearch =
          !normalizedSearchTerm ||
          hero.displayName.toLocaleLowerCase().includes(normalizedSearchTerm) ||
          hero.heroId.toLocaleLowerCase().includes(normalizedSearchTerm);
        const matchesRole =
          role === 'ALL' || hero.primaryRole === role || hero.secondaryRole === role;
        return matchesSearch && matchesRole;
      });

      const strategies = strategyCatalog.strategies.map((definition) => ({
        code: definition.code,
        label: definition.label,
        description: definition.description,
        selected: definition.code === strategy,
      }));

      const result: TeamConfigModel = {
        teamId: configuration.teamId,
        leaderId,
        strategy,
        members,
        catalog: filteredCatalog,
        totalHeroes: heroCatalog.count,
        visibleHeroes: filteredCatalog.length,
        appliedFilters: { searchTerm, role },
        strategies,
        currentAttempt: configuration.currentAttempt,
        editability: configuration.editability,
        ...(receipt ? { receipt } : {}),
      };
      return result;
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        TEAM_CONFIG_API_ERROR_STATUS_MAP,
        TEAM_CONFIG_API_ERROR_FALLBACK,
      );
    }
  }

  async saveConfiguration(
  request: TeamConfigSaveRequest,
  query: TeamConfigQueryRequest,): Promise<TeamConfigModel> {
    const teamId = this.context.getCurrentTeamId();
    try {
      const saved = await this.game.saveConfiguration(teamId, {
        companionIds: request.companionIds,
        activeHeroIds: request.activeHeroIds,
        strategy: request.strategy,
      });
      const result: TeamConfigModel = await this.getConfiguration(query, {
        journeyReplaced: saved.journeyReplaced,
      });
      return result;
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        TEAM_CONFIG_API_ERROR_STATUS_MAP,
        TEAM_CONFIG_SAVE_API_ERROR_FALLBACK,
      );
    }
  }
}