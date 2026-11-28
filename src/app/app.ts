import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { PageRouteKey } from './models/portfolio.model';
import { LanguageService } from './services/language.service';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly languageService = inject(LanguageService);
  private readonly seoService = inject(SeoService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly currentRouteKey = signal<PageRouteKey>(this.resolveRouteKey());

  constructor() {
    let hasCompletedInitialNavigation = false;

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.currentRouteKey.set(this.resolveRouteKey());

        if (hasCompletedInitialNavigation && isPlatformBrowser(this.platformId)) {
          // Focus newly revealed heading or main landmark cleanly after route updates.
          queueMicrotask(() => this.routeFocusToPageHeading());
        }
        hasCompletedInitialNavigation = true;
      });

    afterNextRender(() => {
      hasCompletedInitialNavigation = true;
    });

    effect(() => {
      this.seoService.updateMetadata(
        this.languageService.content(),
        this.currentRouteKey(),
      );
    });
  }

  private resolveRouteKey(): PageRouteKey {
    let route: ActivatedRoute | null = this.activatedRoute;
    while (route?.firstChild) {
      route = route.firstChild;
    }
    return (route?.snapshot.data['routeKey'] as PageRouteKey | undefined) ?? 'home';
  }

  private routeFocusToPageHeading(): void {
    const main = this.document.getElementById('main-content');
    const heading = main?.querySelector<HTMLElement>('h1');
    const target = heading ?? main;
    if (!target) {
      return;
    }
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
  }
}
