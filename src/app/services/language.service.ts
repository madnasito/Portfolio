import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  REQUEST,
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
const DEFAULT_LANGUAGE: LanguageCode = 'es';

/** Normalizes a BCP-47 language tag (e.g. 'en-US', 'es-419') to a supported site language. */
export function normalizeSupportedLanguage(tag: string | null | undefined): LanguageCode | null {
  if (!tag) {
    return null;
  }
  const normalized = tag.trim().toLowerCase();
  if (/^es(?:$|[-_])/.test(normalized)) {
    return 'es';
  }
  if (/^en(?:$|[-_])/.test(normalized)) {
    return 'en';
  }
  return null;
}

/** Resolves the highest-priority supported language from an HTTP Accept-Language header. */
export function detectLanguageFromAcceptHeader(header: string | null | undefined): LanguageCode {
  if (!header) {
    return DEFAULT_LANGUAGE;
  }

  const parsed = header
    .split(',')
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(';');
      let q = 1;
      for (const param of params) {
        const match = /^q=([0-9.]+)$/i.exec(param.trim());
        if (match) {
          const weight = Number.parseFloat(match[1]);
          if (Number.isFinite(weight)) {
            q = weight;
          }
        }
      }
      return { tag: rawTag ?? '', q, index };
    })
    .filter((entry) => entry.tag.length > 0 && entry.q > 0)
    .sort((a, b) => (b.q !== a.q ? b.q - a.q : a.index - b.index));

  for (const entry of parsed) {
    const matched = normalizeSupportedLanguage(entry.tag);
    if (matched) {
      return matched;
    }
  }

  return DEFAULT_LANGUAGE;
}

/** Resolves the highest-priority supported language from browser navigator settings. */
export function detectLanguageFromNavigator(
  nav?: Pick<Navigator, 'languages' | 'language'> | null,
): LanguageCode {
  if (!nav) {
    return DEFAULT_LANGUAGE;
  }
  const candidates = [...(Array.isArray(nav.languages) ? nav.languages : []), nav.language];
  for (const tag of candidates) {
    const matched = normalizeSupportedLanguage(tag);
    if (matched) {
      return matched;
    }
  }
  return DEFAULT_LANGUAGE;
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly request = inject(REQUEST, { optional: true });

  private readonly initialLanguage = this.resolveInitialLanguage();
  private readonly currentLanguageSignal = signal<LanguageCode>(this.initialLanguage);
  private readonly primaryLanguageSignal = signal<LanguageCode>(this.initialLanguage);

  readonly language = this.currentLanguageSignal.asReadonly();
  readonly languageOptions = computed<readonly LanguageCode[]>(() =>
    this.primaryLanguageSignal() === 'en' ? ['en', 'es'] : ['es', 'en'],
  );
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

    // Apply client-only overrides/device detection strictly after SSR hydration to prevent NG0500.
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const detected = this.resolveClientPreference();
      if (detected !== this.currentLanguageSignal()) {
        this.currentLanguageSignal.set(detected);
      }
      if (detected !== this.primaryLanguageSignal()) {
        this.primaryLanguageSignal.set(detected);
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

  private resolveInitialLanguage(): LanguageCode {
    if (!isPlatformBrowser(this.platformId)) {
      return detectLanguageFromAcceptHeader(this.request?.headers.get('accept-language'));
    }

    // Match SSR-rendered <html lang> before hydration completes to avoid DOM mismatch.
    const docLang = normalizeSupportedLanguage(this.document.documentElement.lang);
    return docLang ?? DEFAULT_LANGUAGE;
  }

  private resolveClientPreference(): LanguageCode {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }

    return detectLanguageFromNavigator(typeof navigator !== 'undefined' ? navigator : null);
  }
}
