import { Component, OnInit } from '@angular/core';
import { KnockoutStageService } from './service/knockout-stage.service';
import { KnockoutStageViewModel } from './model/knockout-stage-view-model.interface';
import { I18nService, AppCopyKey, AppLanguage } from '../../../core/services/i18n.service';
import {
  EncounterApi,
  KnockoutRoundApi,
  KnockoutStageCode,
  KnockoutMatchApi
} from './model/knockout-stage-api.interface';

type RoundViewMode = 'bracket' | 'encounters';

@Component({
  selector: 'app-knockout-stage',
  templateUrl: './knockout-stage.component.html',
  styleUrls: ['./knockout-stage.component.css'],
  standalone: false,
})
export class KnockoutStageComponent implements OnInit {
  constructor(
    private readonly knockoutstageService: KnockoutStageService,
    readonly i18nService: I18nService,
  ) {}

  readonly roundViewMode: Record<KnockoutStageCode, RoundViewMode> = {
    ROUND_OF_16: 'bracket',
    QUARTERFINAL: 'bracket',
    SEMIFINAL: 'bracket',
    FINAL_STAGE: 'bracket',
  };

  private readonly stageToEncounterKey: Record<KnockoutStageCode, string | null> = {
    ROUND_OF_16: 'round-of-16',
    QUARTERFINAL: 'quarterfinal',
    SEMIFINAL: 'semifinal',
    FINAL_STAGE: null,
  };

  translate(
    key: AppCopyKey,
    lang: AppLanguage,
    params: Record<string, string | number> = {},
  ): string {
    return this.i18nService.translate(key, lang, params);
  }

  ngOnInit(): void {
    this.knockoutstageService.initialize();
  }

  isToggleable(stageCode: KnockoutStageCode | undefined): boolean {
    return !!stageCode && this.stageToEncounterKey[stageCode] !== null;
  }

  getRoundViewMode(stageCode: KnockoutStageCode | undefined): RoundViewMode {
    return stageCode ? (this.roundViewMode[stageCode] ?? 'bracket') : 'bracket';
  }

  toggleRoundView(stageCode: KnockoutStageCode | undefined): void {
    if (!stageCode || !this.isToggleable(stageCode)) {
      return;
    }
    this.roundViewMode[stageCode] =
      this.roundViewMode[stageCode] === 'bracket' ? 'encounters' : 'bracket';
  }

  getEncountersForStage(stageCode: KnockoutStageCode | undefined): EncounterApi[] {
    if (!stageCode) {
      return [];
    }
    const key = this.stageToEncounterKey[stageCode];
    if (!key) {
      return [];
    }
    return this.pageState.data?.encounters?.encounters?.[key] ?? [];
  }

  getDamageDealt(encounter: EncounterApi, teamId: string): number {
    if (!teamId) {
      return 0;
    }
    return encounter.damageByTeam?.find((d) => d.teamId === teamId)?.damageDealt ?? 0;
  }

  trackEncounter(_index: number, encounter: EncounterApi): string {
    return encounter.encounterId;
  }

  trackMatch(_index: number, match: KnockoutMatchApi): number {
    return match?.slot || _index;
  }

  groupMatchesIntoPairs(matches: KnockoutMatchApi[]): KnockoutMatchApi[][] {
    if (!matches || !Array.isArray(matches)) {
      return [];
    }
    const pairs: KnockoutMatchApi[][] = [];
    for (let i = 0; i < matches.length; i += 2) {
      pairs.push(matches.slice(i, i + 2));
    }
    return pairs;
  }

  getStageInfo(stageCode: string | undefined): { cssClass: string; titleKey: AppCopyKey } {
    if (!stageCode) {
      return { cssClass: 'unknown', titleKey: 'r6.title' };
    }

    const code = stageCode.toUpperCase();

    if (code.includes('16') || code.includes('OCTAVO')) {
      return { cssClass: 'round-of-16', titleKey: 'r6.roundOf16' };
    }
    if (code.includes('QUARTER') || code.includes('CUARTO')) {
      return { cssClass: 'quarterfinals', titleKey: 'r6.quarterfinal' };
    }
    if (code.includes('SEMI')) {
      return { cssClass: 'semifinals', titleKey: 'r6.semifinal' };
    }
    if (code.includes('FINAL')) {
      return { cssClass: 'final', titleKey: 'r6.final' };
    }

    return { cssClass: 'unknown', titleKey: 'r6.title' };
  }

  get knockoutRounds(): KnockoutRoundApi[] {
    return this.pageState.data?.knockout?.rounds || [];
  }

  get pageState(): KnockoutStageViewModel {
    return this.knockoutstageService.getViewModel();
  }

  getTeamName(teamId: string | null | undefined): string {
    if (!teamId) {
      return this.translate('r4.toBeDetermined', this.pageState.lang);
    }
    return this.pageState.data?.teamNames?.[teamId] ?? teamId;
  }

  private readonly PLAYER_TEAM_NAME = 'Jean Grey Team';

  isPlayerTeam(teamId: string | null | undefined): boolean {
    if (!teamId) {
      return false;
    }
    return this.pageState.data?.teamNames?.[teamId] === this.PLAYER_TEAM_NAME;
  }
}
