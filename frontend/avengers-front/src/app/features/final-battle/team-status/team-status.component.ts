import { Component, OnInit } from '@angular/core';
import { HeroArtworkResolverService } from '../../../core/services/hero-artwork-resolver.service';
import { I18nService } from '../../../core/services/i18n.service';
import { TeamStatusHeroApi } from './model/team-status-api.interface';
import { TeamStatusViewModel } from './model/team-status-view-model.interface';
import { TeamStatusService } from './service/team-status.service';

@Component({
  selector: 'app-team-status',
  templateUrl: './team-status.component.html',
  styleUrls: ['./team-status.component.css'],
  standalone: false,
})
export class TeamStatusComponent implements OnInit {
  constructor(
    private readonly teamstatusService: TeamStatusService,
    readonly i18nService: I18nService,
    readonly artwork: HeroArtworkResolverService,
  ) {}

  get pageState(): TeamStatusViewModel {
    return this.teamstatusService.getViewModel();
  }

  ngOnInit(): void {
    this.teamstatusService.initialize();
  }

  refresh(): void {
    this.teamstatusService.initialize();
  }

  conditionLabel(hero: TeamStatusHeroApi): string {
    if (hero.condition === 'AVAILABLE') {
      return this.i18nService.t('r11.available');
    }
    if (hero.condition === 'KO') {
      return this.i18nService.t('r11.knockedOut');
    }
    return hero.condition;
  }

    outcomeLabel(code: string): string {
    switch (code) {
      case 'VICTORY':
        return this.i18nService.t('r6.victory');
      case 'DEFEAT':
        return this.i18nService.t('r6.defeat');
      case 'ABANDON':
        return this.i18nService.t('r6.abandon');
      case 'DRAW':
        return this.i18nService.t('r6.draw');
      default:
        return code;
    }
  }

  trackByHeroId(_index: number, hero: TeamStatusHeroApi): string {
    return hero.heroId;
  }
}