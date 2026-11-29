import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOME_DATA } from '../../data/sections/home-directory.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home-directory',
  imports: [RouterLink],
  template: `
    <section class="py-12" aria-labelledby="directory-heading">
      <div class="container">
        <header class="mb-7">
          <h2 id="directory-heading" class="fs-2xl fw-bolder mb-2">{{ home().directoryTitle }}</h2>
          <p class="fg-2 mb-0">{{ home().directorySubtitle }}</p>
        </header>

        <div class="d-grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (card of home().pageCards; track card.path; let idx = $index) {
            <a
              class="card hover-lift text-decoration-none directory-card"
              [attr.data-accent]="idx === 0 ? 'emerald' : idx === 1 ? 'cyan' : idx === 2 ? 'violet' : 'cyan'"
              [routerLink]="card.path"
            >
              <div class="card-body">
                <div class="d-flex align-items-center gap-3 font-monospace fs-xs fg-2">
                  <span class="fw-bold card-index">{{ card.index }}</span>
                  <span>{{ card.category }}</span>
                </div>

                <h3 class="fs-xl fw-bold fg-body">{{ card.title }}</h3>
                <p class="fg-1 fs-sm flex-grow-1 mb-0">{{ card.description }}</p>

                <span class="d-inline-flex align-items-center gap-2 pt-2 fs-sm fw-bold fg-primary">
                  <span>{{ home().exploreLabel }}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          }
        </div>

        <aside class="card theme-plum theme-contrast mt-9 border">
          <div class="card-body flex-row flex-wrap align-items-center justify-content-between gap-5 p-7">
            <h2 class="fs-xl fw-bolder mb-0" style="max-inline-size: 32ch;">{{ home().closingTitle }}</h2>
            <a class="btn-solid theme-primary btn-push" routerLink="/contact">
              <span>{{ home().closingCtaLabel }}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .directory-card {
      border-block-start: 4px solid var(--tone-solid, var(--palette-coral));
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
