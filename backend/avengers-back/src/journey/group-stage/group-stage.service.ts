import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { ErrorCode } from '../../basic/error/error-code.enum';
import { ApiErrorMappingRule, ApiErrorStatusMap, ErrorUtils } from '../../basic/error/error.utils';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import {
  EncounterSummaryApi,
  GroupApi,
  GroupStandingApi,
} from '../../basic/model/game-api/journey-stages.model';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import {
  EncounterTeamModel,
  GroupEncounterModel,
  GroupStageModel,
  GroupStandingModel,
  GroupSummaryModel,
} from './model/group-stage.model';

const GROUP_STAGE_API_ERROR_STATUS_MAP: ApiErrorStatusMap = {
  [HttpStatus.NOT_FOUND]: {
    messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
    message: 'Group stage is not available right now.',
  },
  [HttpStatus.CONFLICT]: {
    messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
    message: 'Group stage is not available right now.',
  },
};

const GROUP_STAGE_API_ERROR_FALLBACK: ApiErrorMappingRule = {
  messageCode: ErrorCode.JOURNEY_UNAVAILABLE,
  message: 'Unable to load the group stage right now.',
};

@Injectable()
export class GroupStageService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getGroupStage(requestedGroupId?: string): Promise<GroupStageModel> {
    const playerTeamId = this.context.getCurrentTeamId();
    try {
      const [stages, journeyTeams] = await Promise.all([
        this.game.currentStages(playerTeamId),
        this.game.currentTeams(playerTeamId),
      ]);
      const teamNames = new Map(journeyTeams.teams.map((team) => [team.teamId, team.name]));
      const groups = stages.groupStage.groups.map((group) =>
        this.toGroup(group, playerTeamId, teamNames),
      );

      if (groups.length === 0) {
        return {
          attemptId: stages.attemptId,
          playerTeamId,
          selectedGroupId: null,
          groups,
          encounters: [],
        };
      }

      const selectedGroupId = this.resolveSelectedGroupId(groups, requestedGroupId);
      const groupEncounters = await this.game.currentEncounters(
        playerTeamId,
        `group-${selectedGroupId.toLowerCase()}`,
      );

      return {
        attemptId: stages.attemptId,
        playerTeamId,
        selectedGroupId,
        groups,
        encounters: groupEncounters.encounters.map((encounter) =>
          this.toEncounter(encounter, playerTeamId, teamNames),
        ),
      };
    } catch (error) {
      ErrorUtils.mapGameApiError(
        error,
        GROUP_STAGE_API_ERROR_STATUS_MAP,
        GROUP_STAGE_API_ERROR_FALLBACK,
      );
    }
  }

  private resolveSelectedGroupId(groups: GroupSummaryModel[], requestedGroupId?: string): string {
    if (requestedGroupId) {
      const requested = groups.find((group) => group.groupId === requestedGroupId);
      if (!requested) {
        throw new NotFoundException(`Group '${requestedGroupId}' was not found.`);
      }
      return requested.groupId;
    }
    return (groups.find((group) => group.containsPlayerTeam) ?? groups[0]).groupId;
  }

  private toGroup(
    group: GroupApi,
    playerTeamId: string,
    teamNames: Map<string, string>,
  ): GroupSummaryModel {
    const standings = group.standings.map((standing) =>
      this.toStanding(standing, playerTeamId, teamNames),
    );
    return {
      groupId: group.groupId,
      containsPlayerTeam: standings.some((standing) => standing.isPlayerTeam),
      standings,
    };
  }

  private toStanding(
    standing: GroupStandingApi,
    playerTeamId: string,
    teamNames: Map<string, string>,
  ): GroupStandingModel {
    return {
      position: standing.position,
      teamId: standing.teamId,
      teamName: teamNames.get(standing.teamId) ?? standing.teamId,
      isPlayerTeam: standing.teamId === playerTeamId,
      played: standing.played,
      wins: standing.wins,
      draws: standing.draws,
      losses: standing.losses,
      points: standing.points,
      damageDealt: standing.damageDealt,
      damageReceived: standing.damageReceived,
      damageDifference: standing.damageDifference,
      qualified: standing.qualified,
    };
  }

  private toEncounter(
    encounter: EncounterSummaryApi,
    playerTeamId: string,
    teamNames: Map<string, string>,
  ): GroupEncounterModel {
    const played = encounter.results.some((result) => Boolean(result.resultCode));
    return {
      encounterId: encounter.encounterId,
      status: played ? 'PLAYED' : 'PENDING',
      teamA: this.toEncounterTeam(encounter, encounter.teamAId, playerTeamId, teamNames),
      teamB: this.toEncounterTeam(encounter, encounter.teamBId, playerTeamId, teamNames),
      winnerTeamId: encounter.winnerTeamId,
      resolutionCode: encounter.resolutionCode ?? null,
    };
  }

  private toEncounterTeam(
    encounter: EncounterSummaryApi,
    teamId: string,
    playerTeamId: string,
    teamNames: Map<string, string>,
  ): EncounterTeamModel {
    return {
      teamId,
      teamName: teamNames.get(teamId) ?? teamId,
      isPlayerTeam: teamId === playerTeamId,
      resultCode: encounter.results.find((result) => result.teamId === teamId)?.resultCode ?? null,
      damageDealt:
        encounter.damageByTeam.find((damage) => damage.teamId === teamId)?.damageDealt ?? null,
    };
  }
}