import { Injectable } from '@angular/core';
import { ApiError, toApiError } from '../../../../core/models/api-error.interface';
import { ApiService } from '../../../../core/services/api.service';
import { AppContextService } from '../../../../core/services/app-context.service';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { HeroArtworkResolverService } from '../../../../core/services/hero-artwork-resolver.service';
import { HeroRosterRoleEnum } from '../../hero-roster/model/hero-roster-role.enum';
import { TeamConfigApi } from '../model/team-config-api.interface';
import { TeamConfigViewModel } from '../model/team-config-view-model.interface';

@Injectable({ providedIn: 'root' })
export class TeamConfigService extends BaseApiService {
  private readonly pageState: TeamConfigViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    data: null,
    searchTerm: '',
    roleFilter: HeroRosterRoleEnum.ALL,
    lang: 'en',
  };

  constructor(
    api: ApiService,
    private readonly artwork: HeroArtworkResolverService,
    private readonly appContextService: AppContextService,
  ) {
    super(api);
  }

  getViewModel(): TeamConfigViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.pageState.lang = this.appContextService.getCurrentLang();
    this.loadConfiguration(this.pageState.searchTerm, this.pageState.roleFilter);
  }

  setSearchTerm(searchTerm: string): void {
    this.pageState.searchTerm = searchTerm ?? '';
    this.loadConfiguration(this.pageState.searchTerm, this.pageState.roleFilter);
  }

  setRoleFilter(roleFilter: HeroRosterRoleEnum): void {
    this.pageState.roleFilter = roleFilter;
    this.loadConfiguration(this.pageState.searchTerm, this.pageState.roleFilter);
  }

  portraitPath(heroId: string): string {
    return this.artwork.portraitPath(heroId);
  }

  imageError(event: Event): void {
    this.artwork.useFallback(event);
  }

  private loadConfiguration(searchTerm: string, roleFilter: HeroRosterRoleEnum): void {
    this.pageState.status = 'loading';
    this.pageState.error = null;
    this.pageState.errorCode = null;

    this.getData<TeamConfigApi>('/my-team/configuration', {
      searchTerm,
      role: roleFilter,
    }).subscribe({
      next: (data) => {
        this.pageState.data = data;
        this.pageState.status = 'data';
      },
      error: (error: unknown) => {
        const apiError: ApiError = toApiError(error);
        this.pageState.status = 'error';
        this.pageState.error = apiError.message;
        this.pageState.errorCode = apiError.messageCode;
      },
    });
  }
}