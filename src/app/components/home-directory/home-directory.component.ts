import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOME_DATA } from '../../data/sections/home-directory.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home-directory',
  imports: [RouterLink],
  template: `
    <section class="py-10" aria-labelledby="directory-heading">
      <div class="container d-flex flex-column gap-6">
        <header class="d-flex flex-wrap align-items-baseline justify-content-between gap-2">
          <h2 id="directory-heading" class="fs-xl fw-bolder mb-0">{{ home().directoryTitle }}</h2>
          <p class="font-monospace fs-xs fg-2 mb-0">{{ home().directorySubtitle }}</p>
        </header>

        <!-- Asymmetric Flagship Spotlight Tile -->
        <a
          class="bento-tile rounded-4 p-6 md:p-7 text-decoration-none d-block spotlight-tile"
          routerLink="/projects"
        >
          <div class="row g-6 align-items-center">
            <div class="col-12 lg:col-7 d-flex flex-column gap-3">
              <span class="font-monospace fs-xs fw-bold fg-primary">{{ home().spotlightTag }}</span>
              <h3 class="fs-2xl fw-bolder fg-body mb-0">{{ home().spotlightTitle }}</h3>
              <p class="fg-1 fs-sm mb-0">{{ home().spotlightSummary }}</p>

              <div class="d-flex flex-wrap gap-2 pt-1">
                @for (metric of home().spotlightMetrics; track metric) {
                  <span class="spec-pill">{{ metric }}</span>
                }
              </div>

              <span class="d-inline-flex align-items-center gap-2 pt-2 fs-sm fw-bold fg-primary">
                <span>{{ home().spotlightCta }}</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>

            <div class="col-12 lg:col-5" aria-hidden="true">
              <div class="p-4 rounded-3 border bg-2">
                <svg viewBox="0 0 300 108" class="w-100 d-block" fill="none">
                  <path d="M58 54 H122 M178 54 H242" stroke="rgba(219, 84, 97, 0.65)" stroke-width="1.75" stroke-dasharray="4 4" />
                  <rect x="6" y="30" width="58" height="48" rx="8" fill="#171738" stroke="rgba(110, 125, 171, 0.45)" />
                  <text x="35" y="51" text-anchor="middle" fill="#ffb3ba" font-size="9" font-family="monospace">MOBILE</text>
                  <text x="35" y="65" text-anchor="middle" fill="#cbd2eb" font-size="8" font-family="monospace">-80%</text>

                  <rect x="116" y="22" width="68" height="64" rx="10" fill="rgba(99, 38, 74, 0.35)" stroke="#db5461" stroke-width="1.5" />
                  <text x="150" y="50" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="bold" font-family="monospace">NestJS</text>
                  <text x="150" y="65" text-anchor="middle" fill="#c3c9fa" font-size="8" font-family="monospace">WS + DB</text>

                  <rect x="236" y="30" width="58" height="48" rx="8" fill="#171738" stroke="rgba(87, 98, 213, 0.7)" />
                  <text x="265" y="51" text-anchor="middle" fill="#c3c9fa" font-size="9" font-family="monospace">PC P2P</text>
                  <text x="265" y="65" text-anchor="middle" fill="#cbd2eb" font-size="8" font-family="monospace">LAN</text>
                </svg>
              </div>
            </div>
          </div>
        </a>

        <!-- Compact 3-Column Bento Index -->
        <div class="d-grid grid-cols-1 md:grid-cols-3 gap-5">
          @for (card of home().pageCards; track card.path; let idx = $index) {
            <a
              class="bento-tile rounded-4 p-5 text-decoration-none d-flex flex-column gap-3 directory-card"
              [attr.data-accent]="idx === 0 ? 'cyan' : idx === 1 ? 'violet' : 'emerald'"
              [routerLink]="card.path"
            >
              <div class="d-flex align-items-center justify-content-between font-monospace fs-xs fg-2">
                <span class="fw-bold card-index">{{ card.index }}</span>
                <span>{{ card.category }}</span>
              </div>

              <h3 class="fs-lg fw-bold fg-body mb-0">{{ card.title }}</h3>
              <p class="fg-1 fs-xs flex-grow-1 mb-0">{{ card.description }}</p>

              <span class="d-inline-flex align-items-center gap-2 font-monospace fs-xs fw-bold fg-primary">
                <span>{{ home().exploreLabel }}</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          }
        </div>

        <!-- Minimal Inline Closing Strip -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-4 pt-4 border-top">
          <p class="fs-md fw-bold fg-body mb-0">{{ home().closingTitle }}</p>
          <a class="btn-solid theme-primary btn-push" routerLink="/contact">
            <span>{{ home().closingCtaLabel }}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .spotlight-tile {
      border-inline-start: 4px solid var(--palette-coral);
    }

    .directory-card {
      border-block-start: 3px solid var(--tone-solid, var(--palette-coral));
    }

    .card-index {
      color: var(--tone-color, var(--primary-fg));
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeDirectoryComponent {
  private readonly languageService = inject(LanguageService);

  readonly home = this.languageService.select(HOME_DATA);
}
