import { Component, OnInit } from '@angular/core';
import { FinalBattleService } from './service/final-battle.service';
import { GroupedAction } from './model/final-battle.model';

@Component({
  selector: 'app-final-battle',
  templateUrl: './final-battle.component.html',
  styleUrls: ['./final-battle.component.css']
})
export class FinalBattleComponent implements OnInit {
  readonly screen$ = this.battleService.screen$;

  constructor(public battleService: FinalBattleService) {}

  ngOnInit(): void {
    this.battleService.loadScreen().subscribe();
  }

  public get currentHeroActions(): GroupedAction[] {
    const screen = this.battleService.currentScreen;
    if (!screen || !this.battleService.selectedHeroId) return [];

    const heroEntry = screen.groupedActions?.find(
      (h: any) => h.heroId === this.battleService.selectedHeroId
    );
    return heroEntry ? heroEntry.actions : [];
  }

  public canExecute(): boolean {
    if (!this.battleService.selectedAction) return false;

    const targets = this.battleService.selectedAction.targets;
    if (!targets || targets.length === 0) {
      return true;
    }

    return !!this.battleService.selectedTarget;
  }

  public executeAction(): void {
    if (!this.canExecute() || this.battleService.submitting) return;

    let targetActionId: string | undefined;

    if (this.battleService.selectedTarget) {
      targetActionId = this.battleService.selectedTarget.actionId;
    } else if (this.battleService.selectedAction?.actionId) {
      targetActionId = this.battleService.selectedAction.actionId;
    } else {
      const targets = this.battleService.selectedAction?.targets;
      if (targets && targets.length > 0) {
        targetActionId = targets[0].actionId;
      }
    }

    if (!targetActionId) return;

    this.battleService.play({
      type: 'CHOOSE_ACTION',
      actionId: targetActionId
    }).subscribe();
  }

  public startBattle(): void {
    if (this.battleService.submitting) return;
    this.battleService.play({ type: 'START' }).subscribe();
  }

  public abandonBattle(): void {
    if (this.battleService.submitting) return;
    this.battleService.play({ type: 'ABANDON' }).subscribe();
  }
}