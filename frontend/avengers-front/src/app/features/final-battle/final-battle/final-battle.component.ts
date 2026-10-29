import { Component, OnInit } from '@angular/core';
import { FinalBattleService } from './service/final-battle.service';
import {
  FinalBattleViewModel,
  FinalActionGroupModel,
  FinalActionOptionModel,
  FinalInventoryItemModel,
  FinalActionSide,
  FinalHeroModel,
  FinalTeamModel,
} from './model/final-battle.model';
import { HeroArtworkResolverService } from '../../../core/services/hero-artwork-resolver.service';
import { I18nService, AppCopyKey, AppLanguage } from '../../../core/services/i18n.service';

type SidePanel = 'abilities' | 'inventory' | 'team';

interface SwapEntry {
  heroId: string;
  name: string;
  isLeader: boolean;
  groups: FinalActionGroupModel[];
}

@Component({
  selector: 'app-final-battle',
  templateUrl: './final-battle.component.html',
  styleUrls: ['./final-battle.component.css'],
})
export class FinalBattleComponent implements OnInit {
  constructor(
    public readonly battleService: FinalBattleService,
    readonly i18nService: I18nService,
    readonly artwork: HeroArtworkResolverService,
  ) {}

  ngOnInit(): void {
    this.battleService.initialize();
  }

  get pageState(): FinalBattleViewModel {
    return this.battleService.getViewModel();
  }

  translate(
    key: AppCopyKey,
    lang: AppLanguage,
    params: Record<string, string | number> = {},
  ): string {
    return this.i18nService.translate(key, lang, params);
  }

  public get currentHeroActions(): FinalActionGroupModel[] {
    const screen = this.pageState.data;
    if (!screen || !this.battleService.selectedHeroId) 
      {return []};
    return screen.actions?.filter((a) => a.actorHeroId === this.battleService.selectedHeroId) || [];
  }

  public canExecute(): boolean {
    return !!this.battleService.selectedOption?.actionId;
  }

  public startBattle(): void {
    if (this.pageState.submitting) 
      {return};
    this.battleService.play({ type: 'START' }).subscribe();
  }

  public executeAction(): void {
    if (!this.canExecute() || this.pageState.submitting) 
      {return};
    const actionId = this.battleService.selectedOption!.actionId;
    this.battleService.play({ type: 'CHOOSE_ACTION', actionId }).subscribe();
  }

  public abandonBattle(): void {
    if (this.pageState.submitting) 
      {return};
    this.battleService.play({ type: 'ABANDON' }).subscribe();
  }

  public onGroupSelect(group: FinalActionGroupModel): void {
    this.battleService.selectActionGroup(group);
    if (group.options.length === 1) {
      this.battleService.selectOption(group.options[0]);
    }
  }

  public onOptionSelect(option: FinalActionOptionModel): void {
    this.battleService.selectOption(option);
  }

  public isGroupSelected(group: FinalActionGroupModel): boolean {
    return this.battleService.selectedGroup?.groupKey === group.groupKey;
  }

  public isOptionSelected(option: FinalActionOptionModel): boolean {
    return this.battleService.selectedOption?.actionId === option.actionId;
  }

  public targetLabel(option: FinalActionOptionModel): string {
    const target = option.target;
    if (!target) {
      return this.translate('r9.noTarget', this.pageState.lang);
    }
    if (target.targetType === 'HERO') {
      const screen = this.pageState.data;
      const heroes = [...(screen?.player.heroes ?? []), ...(screen?.opponent.heroes ?? [])];
      return heroes.find((hero) => hero.heroId === target.targetId)?.name ?? target.targetId;
    }
    if (target.targetType === 'TEAM') {
      return target.sideCode === 'PLAYER'
        ? this.translate('r9.playerTeam', this.pageState.lang)
        : this.translate('r9.opponent', this.pageState.lang);
    }
    return target.targetId;
  }

  public trackGroup(_index: number, group: FinalActionGroupModel): string {
    return group.groupKey;
  }

  public trackOption(_index: number, option: FinalActionOptionModel): string {
    return option.actionId;
  }

  public activeHeroes(team: FinalTeamModel): FinalHeroModel[] {
    return team.heroes.filter((hero) => hero.status === 'ACTIVE');
  }

  public reserveHeroes(team: FinalTeamModel): FinalHeroModel[] {
    return team.heroes.filter((hero) => hero.status !== 'ACTIVE');
  }

  public conditionLabel(hero: FinalHeroModel): string {
    if (hero.condition === 'AVAILABLE') {
      return this.i18nService.t('r11.available');
    }
    if (hero.condition === 'KNOCKED_OUT' || hero.condition === 'KO') {
      return this.i18nService.t('r11.knockedOut');
    }
    return hero.condition;
  }

  public isHeroSelectable(side: FinalActionSide, selectable: boolean): boolean {
    return side === 'PLAYER' && selectable && !this.pageState.submitting;
  }

  public isHeroSelected(hero: FinalHeroModel, side: FinalActionSide): boolean {
    const target = this.battleService.selectedOption?.target;
    const isActor = side === 'PLAYER' && hero.heroId === this.battleService.selectedHeroId;
    const isChosenTarget =
      !!target &&
      target.targetType === 'HERO' &&
      target.targetId === hero.heroId &&
      target.sideCode === side;
    return isActor || isChosenTarget;
  }

  public isTarget(heroId: string, side: FinalActionSide): boolean {
    return this.selectedGroupOptions().some(
      (option) =>
        option.target?.targetType === 'HERO' &&
        option.target.targetId === heroId &&
        option.target.sideCode === side,
    );
  }

  public isTeamTargeted(side: FinalActionSide): boolean {
    return this.selectedGroupOptions().some(
      (option) => option.target?.targetType === 'TEAM' && option.target.sideCode === side,
    );
  }

  public isTeamSelected(side: FinalActionSide): boolean {
    const target = this.battleService.selectedOption?.target;
    return !!target && target.targetType === 'TEAM' && target.sideCode === side;
  }

  public onHeroClick(heroId: string, side: FinalActionSide): void {
    if (side === 'PLAYER') {
      this.battleService.selectHero(heroId);
    }
  }

  public trackByHeroId(_index: number, hero: FinalHeroModel): string {
    return hero.heroId;
  }

  private selectedGroupOptions(): FinalActionOptionModel[] {
    return this.battleService.selectedGroup?.options ?? [];
  }

  public activePanel: SidePanel = 'abilities';

  public showPanel(panel: SidePanel): void {
    this.activePanel = panel;
  }

  public trackItem(_index: number, item: FinalInventoryItemModel): string {
    return item.itemId;
  }

  public powerUpGroupFor(item: FinalInventoryItemModel): FinalActionGroupModel | null {
    const groups = this.pageState.data?.actions ?? [];
    return (
      groups.find((group) => group.actionCode === 'POWER_UP' && group.itemId === item.itemId) ??
      null
    );
  }

  public onItemSelect(item: FinalInventoryItemModel): void {
    const group = this.powerUpGroupFor(item);
    if (group) {
      this.onGroupSelect(group);
    }
  }

  public isItemSelected(item: FinalInventoryItemModel): boolean {
    const group = this.powerUpGroupFor(item);
    return !!group && this.isGroupSelected(group);
  }

  public get strategyGroups(): FinalActionGroupModel[] {
    const groups = this.pageState.data?.actions ?? [];
    return groups.filter((group) => group.actionCode === 'CHANGE_STRATEGY');
  }

    public get swapEntries(): SwapEntry[] {
    const screen = this.pageState.data;
    const swaps = (screen?.actions ?? []).filter((group) => group.actionCode === 'SWAP');
    const entries: SwapEntry[] = [];

    for (const group of swaps) {
      const heroId = group.outgoingHeroId ?? '';
      let entry = entries.find((item) => item.heroId === heroId);
      if (!entry) {
        const hero = screen?.player.heroes.find((item) => item.heroId === heroId);
        entry = {
          heroId,
          name: hero?.name ?? heroId,
          isLeader: hero?.isLeader ?? false,
          groups: [],
        };
        entries.push(entry);
      }
      entry.groups.push(group);
    }
    return entries;
  }

  public trackEntry(_index: number, entry: SwapEntry): string {
    return entry.heroId;
  }

  public swapGroupsFor(hero: FinalHeroModel): FinalActionGroupModel[] {
    const groups = this.pageState.data?.actions ?? [];
    return groups.filter(
      (group) => group.actionCode === 'SWAP' && group.incomingHeroId === hero.heroId,
    );
  }

  public swapOutgoingName(group: FinalActionGroupModel): string {
    const hero = this.pageState.data?.player.heroes.find(
      (item) => item.heroId === group.outgoingHeroId,
    );
    return hero?.name ?? group.outgoingHeroId ?? '';
  }

  public isSwapOutgoingLeader(group: FinalActionGroupModel): boolean {
    const hero = this.pageState.data?.player.heroes.find(
      (item) => item.heroId === group.outgoingHeroId,
    );
    return hero?.isLeader ?? false;
  }

}
