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
      <div class="d-flex flex-wrap align-items-center gap-2 font-monospace fs-xs fg-body">
        <span class="spec-pill">Flutter Mobile</span>
        <span aria-hidden="true">↔</span>
        <span class="spec-pill">Angular · NestJS</span>
        <span aria-hidden="true">↔</span>
        <span class="spec-pill">MongoDB · Docker</span>
        <span aria-hidden="true">↔</span>
        <span class="spec-pill">PC P2P LAN</span>
      </div>
    </div>

    <section aria-labelledby="decisions-heading">
      <h3 id="decisions-heading" class="fs-md fw-bold mb-3">
        {{ project().modalDecisionsTitle }}
      </h3>
      <div class="row g-4">
        @for (item of project().modalDecisions; track $index) {
          <div class="col-12 md:col-4">
            <article class="p-4 rounded-3 border bg-2 h-100 d-flex flex-column gap-2">
              <span class="font-monospace fs-xs fw-bold fg-2">{{ item.challenge }}</span>
              <p class="fs-sm fg-body mb-0">{{ item.decision }}</p>
              <span class="mt-auto pt-2 font-monospace fs-xs fw-semibold fg-primary">{{ item.outcome }}</span>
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
        @for (highlight of project().modalHighlights; track $index) {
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
