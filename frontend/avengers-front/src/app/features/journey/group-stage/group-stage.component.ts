import { Component, OnInit } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';
import { GroupStageViewModel } from './model/group-stage-view-model.interface';
import { GroupStageService } from './service/group-stage.service';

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

  ngOnInit(): void {
    this.groupStageService.initialize();
  }
}