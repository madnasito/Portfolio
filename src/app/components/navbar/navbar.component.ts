import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageCode } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';
import { CommandPaletteComponent } from '../command-palette/command-palette.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommandPaletteComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private readonly languageService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly headerInnerRef = viewChild<ElementRef<HTMLDivElement>>('headerInner');
  private readonly siteMenuRef = viewChild<ElementRef<HTMLUListElement>>('siteMenu');

  readonly language = this.languageService.language;
  readonly languageOptions = this.languageService.languageOptions;
  readonly contact = this.languageService.contact;
  readonly content = this.languageService.shell;
  readonly nav = computed(() => this.content().navbar);

  readonly isScrolled = signal(false);
  readonly isCompactLayout = signal(false);
  readonly isMobileMenuOpen = signal(false);
  readonly isCommandPaletteOpen = signal(false);

  private readonly supportsPopover = computed(() => {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    return (
      typeof HTMLElement !== 'undefined' &&
      Object.hasOwn(HTMLElement.prototype, 'popover')
    );
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const handleScroll = (): void => {
        this.isScrolled.set(window.scrollY > 16);
      };
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', handleScroll));

      const mediaQuery =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(max-width: 1023px)')
          : null;
      const syncNavigationMode = (): void => {
        const inner = this.headerInnerRef()?.nativeElement;
        const menu = this.siteMenuRef()?.nativeElement;
        const matchesNarrow = mediaQuery?.matches ?? false;
        const overflowed =
          inner && !matchesNarrow ? inner.scrollWidth > inner.clientWidth + 4 : false;
        const compact = matchesNarrow || overflowed;

        this.isCompactLayout.set(compact);

        if (!menu || !this.supportsPopover()) {
          if (!compact) {
            this.isMobileMenuOpen.set(false);
          }
          return;
        }

        if (compact) {
          // Use setAttribute/removeAttribute rather than the popover IDL property.
          if (!menu.hasAttribute('popover')) {
            menu.setAttribute('popover', 'auto');
          }
        } else {
          if (menu.matches(':popover-open') && 'hidePopover' in menu) {
            menu.hidePopover();
          }
          menu.removeAttribute('popover');
          this.isMobileMenuOpen.set(false);
        }
      };

      syncNavigationMode();
      if (mediaQuery) {
        mediaQuery.addEventListener('change', syncNavigationMode);
        this.destroyRef.onDestroy(() =>
          mediaQuery.removeEventListener('change', syncNavigationMode),
        );
      }

      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(() => syncNavigationMode());
        const inner = this.headerInnerRef()?.nativeElement;
        if (inner) {
          observer.observe(inner);
        }
        this.destroyRef.onDestroy(() => observer.disconnect());
      }
      const handleKeydown = (event: KeyboardEvent): void => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
          event.preventDefault();
          this.openCommandPalette();
        }
      };
      window.addEventListener('keydown', handleKeydown);
      this.destroyRef.onDestroy(() => window.removeEventListener('keydown', handleKeydown));
    });
  }

  openCommandPalette(): void {
    this.closeMobileMenu();
    this.isCommandPaletteOpen.set(true);
  }

  onCommandPaletteClosed(): void {
    this.isCommandPaletteOpen.set(false);
  }

  selectLanguage(lang: LanguageCode): void {
    this.languageService.setLanguage(lang);
  }

  onMenuButtonClick(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    // Native popovertarget handles open/close on supported browsers; fallback for older/jsdom.
    if (!this.supportsPopover()) {
      this.isMobileMenuOpen.update((open) => !open);
    }
  }

  onMenuToggle(event: Event): void {
    const toggleEvent = event as Event & { newState?: string };
    if (toggleEvent.newState) {
      this.isMobileMenuOpen.set(toggleEvent.newState === 'open');
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const menu = this.siteMenuRef()?.nativeElement;
    if (menu && this.supportsPopover() && 'hidePopover' in menu && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
  }
}
