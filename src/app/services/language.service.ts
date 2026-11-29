import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  Signal,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PERSONAL_CONTACT, SITE_SHELL_DATA } from '../data/sections/shell.data';
import { LanguageCode, LocalizedData, SiteShellContent } from '../models/portfolio.model';

const STORAGE_KEY = 'portfolio_preferred_lang';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  private readonly currentLanguageSignal = signal<LanguageCode>('es');

  readonly language = this.currentLanguageSignal.asReadonly();
  readonly shell = computed<SiteShellContent>(
    () => SITE_SHELL_DATA[this.currentLanguageSignal()],
  );
  readonly cvPdfPath = computed(
    () => PERSONAL_CONTACT.cvPdfPaths[this.currentLanguageSignal()],
  );
  readonly contact = PERSONAL_CONTACT;

  select<T>(data: LocalizedData<T>): Signal<T> {
    return computed(() => data[this.currentLanguageSignal()]);
  }

  constructor() {
    effect(() => {
      const lang = this.currentLanguageSignal();
      this.document.documentElement.lang = lang;
    });

    // Hydrate saved user preference only after SSR hydration completes to prevent NG0500 mismatches.
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'es' || stored === 'en') {
          this.currentLanguageSignal.set(stored);
        }
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
    });
  }

  setLanguage(lang: LanguageCode): void {
    this.currentLanguageSignal.set(lang);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  toggleLanguage(): void {
    this.setLanguage(this.currentLanguageSignal() === 'es' ? 'en' : 'es');
  }
}
