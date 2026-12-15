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

        <!-- Borderless Split Editorial Madnolia Spotlight -->
        <a
          class="editorial-row d-block text-decoration-none p-4 md:p-5 mx-n4"
          routerLink="/projects"
        >
          <div class="row g-6 align-items-center">
            <div class="col-12 lg:col-7 d-flex flex-column gap-3">
              <span class="font-monospace fs-xs fw-bold fg-primary">{{ home().spotlightTag }}</span>
              <h3 class="fs-2xl fw-bolder fg-body mb-0">{{ home().spotlightTitle }}</h3>
              <p class="fg-1 fs-sm mb-0">{{ home().spotlightSummary }}</p>

              <div class="d-flex flex-wrap gap-2 pt-1">
                @for (metric of home().spotlightMetrics; track $index) {
                  <span class="spec-pill">{{ metric }}</span>
                }
              </div>

              <span class="d-inline-flex align-items-center gap-2 pt-1 font-monospace fs-xs fw-bold fg-primary">
                <span>{{ home().spotlightCta }}</span>
                <span class="rail-arrow" aria-hidden="true">→</span>
              </span>
            </div>

            <div class="col-12 lg:col-5" aria-hidden="true">
              <svg viewBox="0 0 300 108" class="w-100 d-block" fill="none">
                <path d="M58 54 H122 M178 54 H242" stroke="rgba(110, 125, 171, 0.45)" stroke-width="1.35" stroke-dasharray="4 4" />
                <rect x="6" y="30" width="58" height="48" rx="6" fill="rgba(110, 125, 171, 0.08)" stroke="rgba(110, 125, 171, 0.28)" />
                <text x="35" y="51" text-anchor="middle" fill="#f6f7fc" font-size="9" font-family="monospace">MOBILE</text>
                <text x="35" y="65" text-anchor="middle" fill="#9faad4" font-size="8" font-family="monospace">-80%</text>

                <rect x="116" y="22" width="68" height="64" rx="8" fill="rgba(219, 84, 97, 0.1)" stroke="rgba(219, 84, 97, 0.48)" stroke-width="1.25" />
                <text x="150" y="50" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="bold" font-family="monospace">NestJS</text>
                <text x="150" y="65" text-anchor="middle" fill="#cbd2eb" font-size="8" font-family="monospace">WS + DB</text>

                <rect x="236" y="30" width="58" height="48" rx="6" fill="rgba(110, 125, 171, 0.08)" stroke="rgba(110, 125, 171, 0.28)" />
                <text x="265" y="51" text-anchor="middle" fill="#f6f7fc" font-size="9" font-family="monospace">PC P2P</text>
                <text x="265" y="65" text-anchor="middle" fill="#9faad4" font-size="8" font-family="monospace">LAN</text>
              </svg>
            </div>
          </div>
        </a>

        <hr class="my-2 opacity-25" />

        <!-- Open Borderless Subgrid Directory (hover focus spotlight) -->
        <div class="editorial-rail-grid">
          @for (card of home().pageCards; track card.path; let idx = $index) {
            <a
              class="editorial-rail text-decoration-none"
              [routerLink]="card.path"
            >
              <div class="d-flex align-items-baseline justify-content-between font-monospace">
                <span class="fw-bolder fs-xl card-index">{{ card.index }}</span>
                <span class="fs-xs fg-2">{{ card.category }}</span>
              </div>

              <h3 class="fs-lg fw-bold fg-body mb-0">{{ card.title }}</h3>
              <p class="fg-1 fs-xs mb-0">{{ card.description }}</p>

              <span class="d-inline-flex align-items-center gap-2 font-monospace fs-xs fw-bold fg-primary pt-1">
                <span>{{ home().exploreLabel }}</span>
                <span class="rail-arrow" aria-hidden="true">→</span>
              </span>
            </a>
          }
        </div>

        <!-- Minimal Inline Closing Strip -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-4 pt-6 border-top">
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
    .card-index {
      color: var(--fg-2);
      line-height: 1;
    }

    .editorial-row:hover .rail-arrow,
    .editorial-rail:hover .rail-arrow {
      transform: translateX(3px);
    }

    .rail-arrow {
      transition: transform 0.16s ease;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeDirectoryComponent {
  private readonly languageService = inject(LanguageService);

  readonly home = this.languageService.select(HOME_DATA);
}
