import { Component, OnInit } from '@angular/core';
import { FinalBattleService } from './service/final-battle.service';
import {
  FinalBattleViewModel,
  FinalActionGroupModel,
  FinalActionOptionModel,
} from './model/final-battle.model';
import { I18nService, AppCopyKey, AppLanguage } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-final-battle',
  templateUrl: './final-battle.component.html',
  styleUrls: ['./final-battle.component.css'],
})
export class FinalBattleComponent implements OnInit {
  constructor(
    public readonly battleService: FinalBattleService,
    readonly i18nService: I18nService,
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

}
