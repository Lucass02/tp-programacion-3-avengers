import { Component, OnInit } from '@angular/core';
import { AppCopyKey, AppLanguage, I18nService } from '../../../core/services/i18n.service';
import { HeroRosterRoleEnum } from '../hero-roster/model/hero-roster-role.enum';
import {
  CatalogHero,
  CombatStrategy,
  StrategyOption,
  TeamMember,
} from './model/team-config-api.interface';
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
    return this.pageState.draft?.members.filter((member) => member.isActive) ?? [];
  }

  get reserveMembers(): TeamMember[] {
    return this.pageState.draft?.members.filter((member) => !member.isActive) ?? [];
  }

  get vacantActiveSlots(): boolean[] {
    return this.pageState.draft?.vacantSlots.filter((isActive) => isActive) ?? [];
  }

  get vacantReserveSlots(): boolean[] {
    return this.pageState.draft?.vacantSlots.filter((isActive) => !isActive) ?? [];
  }

  get vacantCount(): number {
    return this.pageState.draft?.vacantSlots.length ?? 0;
  }

  get canSave(): boolean {
    return this.teamConfigService.canSave();
  }

  get willReplaceJourney(): boolean {
    return this.teamConfigService.willReplaceJourney();
  }

  get canEditMembers(): boolean {
    return this.pageState.data?.editability.members ?? false;
  }

  get canEditFormation(): boolean {
    return this.pageState.data?.editability.formation ?? false;
  }

  get canEditStrategy(): boolean {
    return this.pageState.data?.editability.strategy ?? false;
  }

  get isLocked(): boolean {
    return !this.canEditMembers && !this.canEditFormation && !this.canEditStrategy;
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

  onRemoveCompanion(heroId: string): void {
    this.teamConfigService.removeCompanion(heroId);
  }

  onCatalogHeroSelect(hero: CatalogHero): void {
    this.teamConfigService.addHero(hero);
  }

  onMemberSelect(heroId: string): void {
    this.teamConfigService.selectForExchange(heroId);
  }

  onStrategySelect(strategy: CombatStrategy): void {
    this.teamConfigService.setStrategy(strategy);
  }

  onSave(): void {
    this.teamConfigService.save();
  }

  retry(): void {
    this.teamConfigService.reload();
  }

  isInTeam(heroId: string): boolean {
    return this.pageState.draft?.members.some((member) => member.heroId === heroId) ?? false;
  }

  canAddHero(hero: CatalogHero): boolean {
    return this.vacantCount > 0 && this.canEditMembers && !this.isInTeam(hero.heroId);
  }

  translate(
    key: AppCopyKey,
    lang: AppLanguage,
    params: Record<string, string | number> = {},
  ): string {
    return this.i18nService.translate(key, lang, params);
  }

  journeyWarning(): string {
    return this.i18nService.text(
      'Changing companions will replace the current Journey.',
      'Cambiar los companions reemplazará el Camino actual.',
    );
  }

  exchangeHint(): string {
    return this.i18nService.text(
      'Select a Hero, then another Hero from the other formation to exchange them. The Leader stays fixed.',
      'Seleccioná un Héroe y luego otro de la otra formación para intercambiarlos. El Líder permanece fijo.',
    );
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

  trackIndex(index: number): number {
    return index;
  }
}