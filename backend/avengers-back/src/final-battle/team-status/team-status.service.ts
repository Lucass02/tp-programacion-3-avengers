import { Injectable } from '@nestjs/common';
import { GameFeatureApiService } from '../../basic/game-feature-api.service';
import { ApplicationContextService } from '../../basic/services/application-context.service';
import {
  FinalStageHeroApi,
  FinalStageSideApi,
} from '../../basic/model/game-api/final-stage-teams.model';
import {
  TeamStatusHeroModel,
  TeamStatusModel,
  TeamStatusSideModel,
} from './model/team-status.model';

@Injectable()
export class TeamStatusService {
  constructor(
    private readonly context: ApplicationContextService,
    private readonly game: GameFeatureApiService,
  ) {}

  async getTeamStatus(): Promise<TeamStatusModel> {
    const teamId = this.context.getCurrentTeamId();
    const language = this.context.language;
    const stage = await this.game.finalStage(teamId, language);

    const summary = {
      status: stage.status,
      phaseLabel: stage.phaseLabel,
      normalTurn: stage.normalTurn,
      turnState: stage.turnState,
      outcomeCode: stage.completion?.outcomeCode ?? null,
    };

    if (stage.status === 'READY') {
      return { ...summary, player: null, opponent: null };
    }

    const [teams, catalog] = await Promise.all([
      this.game.finalStageTeams(teamId),
      this.game.heroes(language),
    ]);
    const names = new Map(catalog.heroes.map((hero) => [hero.id, hero.displayName]));

    return {
      ...summary,
      player: this.toSide(teams.player, names),
      opponent: this.toSide(teams.opponent, names),
    };
  }

  private toSide(side: FinalStageSideApi, names: Map<string, string>): TeamStatusSideModel {
    const toHero = (hero: FinalStageHeroApi): TeamStatusHeroModel => ({
      heroId: hero.heroId,
      displayName: names.get(hero.heroId) ?? hero.heroId,
      condition: hero.condition,
      currentEnergy: hero.currentEnergy,
      maximumEnergy: hero.maximumEnergy,
      currentAbilityPoints: hero.currentAbilityPoints,
      maximumAbilityPoints: hero.maximumAbilityPoints,
      returnAtTurn: hero.returnAtTurn,
    });

    return {
      teamId: side.teamId,
      leaderId: side.leaderId,
      leaderName: names.get(side.leaderId) ?? side.leaderId,
      strategyCode: side.strategyCode,
      synergyCode: side.synergyCode,
      teamActionsRemaining: side.teamActionsRemaining,
      leaderAbilityUsesRemaining: side.leaderAbilityUsesRemaining,
      strategyChangesRemaining: side.strategyChangesRemaining,
      activeHeroes: side.heroes.filter((hero) => hero.status === 'ACTIVE').map(toHero),
      reserveHeroes: side.heroes.filter((hero) => hero.status !== 'ACTIVE').map(toHero),
    };
  }
}