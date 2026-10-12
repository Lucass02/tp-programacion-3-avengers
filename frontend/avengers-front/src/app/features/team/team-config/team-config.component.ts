import { Component, OnInit } from '@angular/core';
import { TeamConfigViewModel } from './model/team-config-view-model.interface';
import { TeamConfigService } from './service/team-config.service';

@Component({
  selector: 'app-team-config',
  templateUrl: './team-config.component.html',
  styleUrls: ['./team-config.component.css'],
  standalone: false,
})
export class TeamConfigComponent implements OnInit {
  constructor(private readonly teamConfigService: TeamConfigService) {}

  get pageState(): TeamConfigViewModel {
    return this.teamConfigService.getViewModel();
  }

  ngOnInit(): void {
    this.teamConfigService.initialize();
  }
}