import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { LiveEventsService } from './service/live-events.service';
import { LiveEventsViewModel } from './model/live-events-view-model.interface';
import { I18nService } from '../../../core/services/i18n.service';
import { LiveEventApi } from './model/live-events-api.interface';

@Component({
  selector: 'app-live-events',
  templateUrl: './live-events.component.html',
  styleUrls: ['./live-events.component.css'],
  standalone: false,
})

export class LiveEventsComponent implements OnInit {
  @ViewChild('lista') lista?: ElementRef<HTMLOListElement>;

  constructor(
    private readonly liveEventsService: LiveEventsService,
    readonly i18nService: I18nService,
  ) { }

  get pageState(): LiveEventsViewModel {
    return this.liveEventsService.getViewModel();
  }
  get isNoJourney(): boolean {
    return this.pageState.errorCode === 'JOURNEY_REQUIRED' && this.pageState.status === 'error';
  }
  refresh(): void {
    this.liveEventsService.refresh();
  }
  retry(): void {
    this.liveEventsService.initialize();
  }
  ngOnInit(): void {
    this.liveEventsService.initialize();
  }
  statusLabel(status: string): string {
    switch (status) {
      case 'READY':
        return this.i18nService.t('r10.statusReady');
      case 'ACTIVE':
        return this.i18nService.t('r10.statusActive');
      case 'COMPLETED':
        return this.i18nService.t('r10.statusCompleted');
      default:
        return status;
    }
  }
  outcomeLabel(outcomeCode: string): string {
    switch (outcomeCode) {
      case 'VICTORY':
        return this.i18nService.t('r10.victory');
      case 'DEFEAT':
        return this.i18nService.t('r10.defeat');
      case 'ABANDON':
        return this.i18nService.t('r10.abandon');
      default:
        return outcomeCode;
    }
  }
  trackBySequence(_index: number, event: LiveEventApi): number {
    return event.sequence;
  }
  scrollToEnd(): void {
    const list = this.lista?.nativeElement;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }
}