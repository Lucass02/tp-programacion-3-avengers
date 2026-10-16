import { Component, OnInit } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';
import { EncounterTeamApi, GroupEncounterApi, GroupSummaryApi } from './model/group-stage-api.interface';
import { GroupStageViewModel } from './model/group-stage-view-model.interface';
import { GroupStageService } from './service/group-stage.service';

const NO_JOURNEY_ERROR_CODE = 'JOURNEY_REQUIRED';

@Component({
  selector: 'app-group-stage',
  templateUrl: './group-stage.component.html',
  styleUrls: ['./group-stage.component.css'],
  standalone: false,
})
export class GroupStageComponent implements OnInit {
  constructor(
    private readonly groupStageService: GroupStageService,
    readonly i18nService: I18nService,
  ) {}

  get pageState(): GroupStageViewModel {
    return this.groupStageService.getViewModel();
  }

  get selectedGroup(): GroupSummaryApi | null {
    const data = this.pageState.data;
    return data?.groups.find((group) => group.groupId === data.selectedGroupId) ?? null;
  }

  get isNoJourney(): boolean {
    return this.pageState.errorCode === NO_JOURNEY_ERROR_CODE;
  }

  ngOnInit(): void {
    this.groupStageService.initialize();
  }

  retry(): void {
    this.groupStageService.initialize();
  }

  selectGroup(groupId: string): void {
    this.groupStageService.selectGroup(groupId);
  }

  statusLabel(encounter: GroupEncounterApi): string {
    return this.i18nService.t(encounter.status === 'PLAYED' ? 'r5.playedState' : 'r5.pending');
  }

  hasPlayerTeam(encounter: GroupEncounterApi): boolean {
    return encounter.teamA.isPlayerTeam || encounter.teamB.isPlayerTeam;
  }

  winnerName(encounter: GroupEncounterApi): string | null {
    if (!encounter.winnerTeamId) {
      return null;
    }
    return (
      this.teamsOf(encounter).find((team) => team.teamId === encounter.winnerTeamId)?.teamName ??
      encounter.winnerTeamId
    );
  }

  isDraw(encounter: GroupEncounterApi): boolean {
    return (
      encounter.status === 'PLAYED' &&
      !encounter.winnerTeamId &&
      this.teamsOf(encounter).every((team) => team.resultCode === 'DRAW')
    );
  }

  private teamsOf(encounter: GroupEncounterApi): EncounterTeamApi[] {
    return [encounter.teamA, encounter.teamB];
  }
}