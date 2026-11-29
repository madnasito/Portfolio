import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FeaturedProjectContent } from '../../models/portfolio.model';

@Component({
  selector: 'app-case-study-dialog-content',
  imports: [],
  template: `
    <div class="p-4 rounded-3 border bg-2">
      <span class="d-block font-monospace fs-xs fw-bold fg-primary mb-2">
        {{ project().modalTopologyLabel }}
      </span>
      <p class="font-monospace fs-xs fg-body mb-0">
        Flutter Mobile (MVVM/BLoC) ↔ Angular SSR ↔ NestJS + WebSockets ↔ MongoDB + Docker ↔ Flutter Desktop P2P LAN
      </p>
    </div>

    <section aria-labelledby="decisions-heading">
      <h3 id="decisions-heading" class="fs-md fw-bold mb-3">
        {{ project().modalDecisionsTitle }}
      </h3>
      <div class="row g-4">
        @for (item of project().modalDecisions; track item.challenge) {
          <div class="col-12 md:col-4">
            <article class="p-4 rounded-3 border bg-2 h-100 d-flex flex-column gap-3">
              <p class="fs-xs fg-2 mb-0">{{ item.challenge }}</p>
              <p class="fs-sm fg-body mb-0">{{ item.decision }}</p>
              <p class="mt-auto font-monospace fs-xs fg-primary mb-0">{{ item.outcome }}</p>
            </article>
          </div>
        }
      </div>
    </section>

    <section aria-labelledby="highlights-heading">
      <h3 id="highlights-heading" class="fs-md fw-bold mb-3">
        {{ project().modalHighlightsTitle }}
      </h3>
      <ul class="clean-list">
        @for (highlight of project().modalHighlights; track highlight) {
          <li>{{ highlight }}</li>
        }
      </ul>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyDialogContentComponent {
  readonly project = input.required<FeaturedProjectContent>();
}
