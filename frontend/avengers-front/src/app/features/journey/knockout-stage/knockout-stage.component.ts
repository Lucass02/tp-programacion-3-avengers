import { Component, OnInit } from '@angular/core';
import { KnockoutStageService } from './service/knockout-stage.service';
import { KnockoutStageViewModel } from './model/knockout-stage-view-model.interface';
import { I18nService, AppCopyKey, AppLanguage } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-knockout-stage',
  templateUrl: './knockout-stage.component.html',
  styleUrls: ['./knockout-stage.component.css'],
  standalone: false,
})
export class KnockoutStageComponent implements OnInit {
  constructor(
    private readonly knockoutstageService: KnockoutStageService,
    readonly i18nService: I18nService,
  ) {}
  
  translate(
    key: AppCopyKey,
    lang: AppLanguage,
    params: Record<string, string | number> = {},
  ): string {
    return this.i18nService.translate(key, lang, params);
  }

  ngOnInit(): void {
    this.knockoutstageService.initialize();
  }

  get pageState(): KnockoutStageViewModel {
    return this.knockoutstageService.getViewModel();
  }
}
