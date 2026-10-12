import { Component, OnInit } from '@angular/core';
import { TeamStatusService } from './service/team-status.service';
import { TeamStatusViewModel } from './model/team-status-view-model.interface';

@Component({
  selector: 'app-team-status',
  templateUrl: './team-status.component.html',
  styleUrls: ['./team-status.component.css'],
  standalone: false,
})
export class TeamStatusComponent implements OnInit {
  constructor(private readonly teamstatusService: TeamStatusService) {}

  get pageState(): TeamStatusViewModel {
    return this.teamstatusService.getViewModel();
  }

  ngOnInit(): void {
    this.teamstatusService.initialize();
  }
}