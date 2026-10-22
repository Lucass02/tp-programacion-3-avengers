import { Component, OnInit } from '@angular/core';
import { AppCopyKey, AppLanguage, I18nService } from '../../../core/services/i18n.service';
import { HeroRosterRoleEnum } from '../hero-roster/model/hero-roster-role.enum';
import { CatalogHero, StrategyOption, TeamMember } from './model/team-config-api.interface';
import { TeamConfigViewModel } from './model/team-config-view-model.interface';
import { TeamConfigService } from './service/team-config.service';

@Component({
  selector: 'app-team-config',
  templateUrl: './team-config.component.html',
  styleUrls: ['./team-config.component.css'],
  standalone: false,
})
export class TeamConfigComponent implements OnInit {
  readonly roles = Object.values(HeroRosterRoleEnum);

  constructor(
    private readonly teamConfigService: TeamConfigService,
    private readonly i18nService: I18nService,
  ) {}

  get pageState(): TeamConfigViewModel {
    return this.teamConfigService.getViewModel();
  }

  get activeMembers(): TeamMember[] {
    return this.pageState.data?.members.filter((member) => member.isActive) ?? [];
  }

  get reserveMembers(): TeamMember[] {
    return this.pageState.data?.members.filter((member) => !member.isActive) ?? [];
  }

  ngOnInit(): void {
    this.teamConfigService.initialize();
  }

  onSearchTermChange(searchTerm: string): void {
    this.teamConfigService.setSearchTerm(searchTerm);
  }

  onRoleFilterChange(roleFilter: HeroRosterRoleEnum): void {
    this.teamConfigService.setRoleFilter(roleFilter);
  }

  retry(): void {
    this.teamConfigService.initialize();
  }

  translate(
    key: AppCopyKey,
    lang: AppLanguage,
    params: Record<string, string | number> = {},
  ): string {
    return this.i18nService.translate(key, lang, params);
  }

  roleLabel(role: string, lang: AppLanguage): string {
    const code = role.toUpperCase();
    if (!(this.roles as string[]).includes(code)) {
      return role;
    }
    return this.translate(`heroRoster.role.${code.toLowerCase()}` as AppCopyKey, lang);
  }

  portraitPath(heroId: string): string {
    return this.teamConfigService.portraitPath(heroId);
  }

  imageError(event: Event): void {
    this.teamConfigService.imageError(event);
  }

  trackMember(_index: number, member: TeamMember): string {
    return member.heroId;
  }

  trackCatalogHero(_index: number, hero: CatalogHero): string {
    return hero.heroId;
  }

  trackStrategy(_index: number, option: StrategyOption): string {
    return option.code;
  }
}