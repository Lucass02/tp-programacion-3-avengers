import { Component, OnInit } from '@angular/core';
import { FinalBattleService } from './service/final-battle.service';
import { FinalBattleActionGroup } from './model/final-battle.model';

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

  // Filtra los grupos de acción por el héroe seleccionado en el nuevo contrato
  public get currentHeroActions(): FinalBattleActionGroup[] {
    const screen = this.battleService.currentScreen;
    if (!screen || !this.battleService.selectedHeroId) return [];
    return screen.actions?.filter(a => a.heroId === this.battleService.selectedHeroId) || [];
  }

  // Verifica que exista una opción con actionId seleccionada
  public canExecute(): boolean {
    return !!this.battleService.selectedOption?.actionId;
  }

  // Ejecuta la jugada enviando el actionId seleccionado al servicio
  public executeAction(): void {
    if (!this.canExecute() || this.battleService.submitting) return;
    const actionId = this.battleService.selectedOption!.actionId;
    this.battleService.play(actionId).subscribe();
  }

  // Reinicia la pantalla ante abandono o recarga
  public abandonBattle(): void {
    if (this.battleService.submitting) return;
    this.battleService.loadScreen().subscribe();
  }
}