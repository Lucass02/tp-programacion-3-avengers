import { Component, OnInit } from '@angular/core';
import { LiveEventsService } from './service/live-events.service';
import { LiveEventsViewModel } from './model/live-events-view-model.interface';
@Component({
  selector: 'app-live-events',
  templateUrl: './live-events.component.html',
  styleUrls: ['./live-events.component.css'],
  standalone: false,
})
export class LiveEventsComponent implements OnInit {
  constructor(private readonly liveEventsService: LiveEventsService) { }
  get pageState(): LiveEventsViewModel {
    return this.liveEventsService.getViewModel();
  }
  ngOnInit(): void {
    this.liveEventsService.initialize();
  }
}
