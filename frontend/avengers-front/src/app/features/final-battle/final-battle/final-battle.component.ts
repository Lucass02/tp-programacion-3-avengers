import { Component, OnInit } from '@angular/core';
import { FinalBattleService } from './service/final-battle.service';
import { GroupedAction } from './model/final-battle.model';

@Component({
  selector: 'app-final-battle',
  templateUrl: './final-battle.component.html',
  styleUrls: ['./final-battle.component.css']
})
export class FinalBattleComponent implements OnInit {
  constructor(public battleService: FinalBattleService) {}

  ngOnInit(): void {
    this.battleService.loadScreen().subscribe();
  }

  public get currentHeroActions(): GroupedAction[] {
    const screen = (this.battleService as any).screenSubject?.value;
    if (!screen || !this.battleService.selectedHeroId) return [];
    const heroEntry = screen.groupedActions?.find(
      (h: any) => h.heroId === this.battleService.selectedHeroId
    );
    return heroEntry ? heroEntry.actions : [];
  }

  public canExecute(): boolean {
    if (!this.battleService.selectedAction) return false;
    // Si la acción no tiene targets, se ejecuta directo; si tiene, exige target seleccionado
    if (!this.battleService.selectedAction.targets || this.battleService.selectedAction.targets.length === 0) {
      return true;
    }
    return !!this.battleService.selectedTarget;
  }

  public executeAction(): void {
    if (!this.canExecute() || this.battleService.submitting) return;

    let targetActionId: string | undefined;
    if (this.battleService.selectedTarget) {
      targetActionId = this.battleService.selectedTarget.actionId;
    } else if (this.battleService.selectedAction?.targets?.[0]) {
      targetActionId = this.battleService.selectedAction.targets[0].actionId;
    }

    if (!targetActionId) return;

    this.battleService.play({
      type: 'CHOOSE_ACTION',
      actionId: targetActionId
    }).subscribe();
  }

  public startBattle(): void {
    this.battleService.play({ type: 'START' }).subscribe();
  }

  public abandonBattle(): void {
    this.battleService.play({ type: 'ABANDON' }).subscribe();
  }
}