import { Injectable } from '@angular/core';
import { finalize } from 'rxjs';
import { ApiError, toApiError } from '../../../../core/models/api-error.interface';
import { ApiService } from '../../../../core/services/api.service';
import { AppContextService } from '../../../../core/services/app-context.service';
import { BaseApiService } from '../../../../core/services/base-api.service';
import { HeroArtworkResolverService } from '../../../../core/services/hero-artwork-resolver.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { HeroRosterRoleEnum } from '../../hero-roster/model/hero-roster-role.enum';
import {
  CatalogHero,
  CombatStrategy,
  SaveTeamConfigBody,
  TeamConfigApi,
  TeamMember,
} from '../model/team-config-api.interface';
import { TeamConfigDraft, TeamConfigViewModel } from '../model/team-config-view-model.interface';

@Injectable({ providedIn: 'root' })
export class TeamConfigService extends BaseApiService {
  private readonly pageState: TeamConfigViewModel = {
    status: 'loading',
    error: null,
    errorCode: null,
    data: null,
    draft: null,
    selectedHeroId: null,
    submitting: false,
    success: null,
    searchTerm: '',
    roleFilter: HeroRosterRoleEnum.ALL,
    lang: 'en',
  };

  constructor(
    api: ApiService,
    private readonly artwork: HeroArtworkResolverService,
    private readonly appContextService: AppContextService,
    private readonly i18nService: I18nService,
  ) {
    super(api);
  }

  getViewModel(): TeamConfigViewModel {
    return this.pageState;
  }

  initialize(): void {
    this.pageState.lang = this.appContextService.getCurrentLang();
    this.pageState.data = null;
    this.pageState.draft = null;
    this.pageState.selectedHeroId = null;
    this.pageState.success = null;
    this.loadConfiguration(this.pageState.searchTerm, this.pageState.roleFilter);
  }

  reload(): void {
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

  removeCompanion(heroId: string): void {
    const draft = this.pageState.draft;
    const member = draft?.members.find((item) => item.heroId === heroId);
    if (!draft || !member || member.isLeader || !this.pageState.data?.editability.members) {
      return;
    }
    draft.members = draft.members.filter((item) => item.heroId !== heroId);
    draft.vacantSlots.push(member.isActive);
    this.pageState.selectedHeroId = null;
    this.touch();
  }

  addHero(hero: CatalogHero): void {
    const draft = this.pageState.draft;
    if (!draft || !draft.vacantSlots.length || !this.pageState.data?.editability.members) {
      return;
    }
    if (draft.members.some((item) => item.heroId === hero.heroId)) {
      return;
    }
    draft.members.push({
      heroId: hero.heroId,
      displayName: hero.displayName,
      primaryRole: hero.primaryRole,
      isLeader: false,
      isActive: draft.vacantSlots.shift() ?? false,
    });
    this.touch();
  }

  selectForExchange(heroId: string): void {
    const draft = this.pageState.draft;
    const member = draft?.members.find((item) => item.heroId === heroId);
    if (!draft || !member || member.isLeader || !this.pageState.data?.editability.formation) {
      return;
    }
    const selected = draft.members.find((item) => item.heroId === this.pageState.selectedHeroId);
    if (!selected || selected.isActive === member.isActive) {
      this.pageState.selectedHeroId = selected?.heroId === heroId ? null : heroId;
      return;
    }
    const selectedWasActive = selected.isActive;
    selected.isActive = member.isActive;
    member.isActive = selectedWasActive;
    this.pageState.selectedHeroId = null;
    this.touch();
  }

  setStrategy(strategy: CombatStrategy): void {
    const draft = this.pageState.draft;
    if (!draft || !this.pageState.data?.editability.strategy) {
      return;
    }
    draft.strategy = strategy;
    this.touch();
  }

  hasChanges(): boolean {
    const data = this.pageState.data;
    const draft = this.pageState.draft;
    if (!data || !draft) {
      return false;
    }
    if (draft.strategy !== data.strategy || draft.vacantSlots.length > 0) {
      return true;
    }
    return this.formationKey(draft.members) !== this.formationKey(data.members);
  }

  canSave(): boolean {
    const draft = this.pageState.draft;
    return (
      !!draft &&
      draft.vacantSlots.length === 0 &&
      this.hasChanges() &&
      !this.pageState.submitting
    );
  }

  willReplaceJourney(): boolean {
    const data = this.pageState.data;
    const draft = this.pageState.draft;
    if (!data || !draft || data.currentAttempt?.status !== 'PRE_FINAL') {
      return false;
    }
    return this.companionKey(draft.members) !== this.companionKey(data.members);
  }

  save(): void {
    const draft = this.pageState.draft;
    if (!draft || !this.canSave()) {
      return;
    }
    this.pageState.submitting = true;
    this.pageState.error = null;
    this.pageState.errorCode = null;
    this.pageState.success = null;

    const query = new URLSearchParams({
      searchTerm: this.pageState.searchTerm,
      role: this.pageState.roleFilter,
    });

    this.putData<TeamConfigApi>(
      `/my-team/configuration?${query.toString()}`,
      this.buildSaveBody(draft),
    )
      .pipe(
        finalize(() => {
          this.pageState.submitting = false;
        }),
      )
      .subscribe({
        next: (value) => {
          this.pageState.data = value;
          this.pageState.status = 'data';
          this.pageState.draft = this.buildDraft(value);
          this.pageState.selectedHeroId = null;
          this.pageState.success = value.receipt?.journeyReplaced
            ? this.i18nService.t('teamConfig.journeyReplaced')
            : this.i18nService.t('teamConfig.saved');
          this.appContextService.reload().subscribe({ error: () => undefined });
        },
        error: (error: unknown) => {
          const apiError: ApiError = toApiError(error);
          this.pageState.error = apiError.message;
          this.pageState.errorCode = apiError.messageCode;
        },
      });
  }

  portraitPath(heroId: string): string {
    return this.artwork.portraitPath(heroId);
  }

  imageError(event: Event): void {
    this.artwork.useFallback(event);
  }

  private touch(): void {
    this.pageState.success = null;
    if (this.pageState.status === 'data') {
      this.pageState.error = null;
      this.pageState.errorCode = null;
    }
  }

  private formationKey(members: TeamMember[]): string {
    return members
      .map((member) => `${member.heroId}:${member.isActive}`)
      .sort()
      .join('|');
  }

  private companionKey(members: TeamMember[]): string {
    return members
      .filter((member) => !member.isLeader)
      .map((member) => member.heroId)
      .sort()
      .join('|');
  }

  private buildSaveBody(draft: TeamConfigDraft): SaveTeamConfigBody {
    return {
      companionIds: draft.members.filter((member) => !member.isLeader).map((member) => member.heroId),
      activeHeroIds: draft.members.filter((member) => member.isActive).map((member) => member.heroId),
      strategy: draft.strategy,
    };
  }

  private buildDraft(data: TeamConfigApi): TeamConfigDraft {
    return {
      members: data.members.map((member) => ({ ...member })),
      vacantSlots: [],
      strategy: data.strategy,
    };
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
        if (!this.pageState.draft) {
          this.pageState.draft = this.buildDraft(data);
        }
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