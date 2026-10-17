import { Component, OnInit } from '@angular/core';
import { KnockoutStageService } from './service/knockout-stage.service';
import { KnockoutStageViewModel } from './model/knockout-stage-view-model.interface';
import { I18nService, AppCopyKey, AppLanguage } from '../../../core/services/i18n.service';
import { KnockoutRoundApi } from './model/knockout-stage-api.interface';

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

  trackMatch(_index: number, match: any): number {
    return match?.slot || _index;
  }

  groupMatchesIntoPairs(matches: any[]): any[][] {
    if (!matches || !Array.isArray(matches)) {
      return [];
    }
    const pairs: any[][] = [];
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
    const data = this.pageState.data;
    if (!data) {
      return [];
    }
    const knockout = data.knockout;
    if (Array.isArray(knockout)) {
      return knockout;
    }
    return Object.values(knockout);
  }

  get pageState(): KnockoutStageViewModel {
    const data = this.knockoutstageService.getViewModel();
    return data;
  }
}
