import { Component, OnInit } from '@angular/core';
import { LiveEventsService } from './service/live-events.service';
import { LiveEventsViewModel } from './model/live-events-view-model.interface';
import { I18nService, AppCopyKey } from '../../../core/services/i18n.service';
@Component({
  selector: 'app-live-events',
  templateUrl: './live-events.component.html',
  styleUrls: ['./live-events.component.css'],
  standalone: false,
})

export class LiveEventsComponent implements OnInit {
  constructor(
    private readonly liveEventsService: LiveEventsService,  
    private readonly i18nService: I18nService
  ) { }

  get pageState(): LiveEventsViewModel {
    return this.liveEventsService.getViewModel();
  }
  get noBattle(): boolean {
    return this.pageState.errorCode === 'JOURNEY_REQUIRED' && this.pageState.status === 'error';
  } 
  ngOnInit(): void {
    this.liveEventsService.initialize();
  }
}
