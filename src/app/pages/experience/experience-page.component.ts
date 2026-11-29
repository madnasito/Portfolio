import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { ExperienceTimelineComponent } from '../../components/experience-timeline/experience-timeline.component';
import { EXPERIENCE_DATA } from '../../data/sections/experience.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-experience-page',
  imports: [AboutSectionComponent, ExperienceTimelineComponent],
  template: `
    <section class="page-shell" aria-labelledby="experience-heading">
      <div class="container">
        <header class="pb-6 mb-7 border-bottom d-flex flex-column gap-3">
          <span class="font-monospace fs-xs fw-bold fg-primary">{{ experience().pageIndex }}</span>
          <h1 id="experience-heading" class="page-title mb-0" tabindex="-1">
            {{ experience().pageTitle }}
          </h1>
          <p class="page-subtitle mb-0">{{ experience().pageSubtitle }}</p>
        </header>

        <div class="row g-8 align-items-start">
          <div class="col-12 lg:col-5 sidebar-sticky">
            <app-about-section />
          </div>
          <div class="col-12 lg:col-7">
            <app-experience-timeline />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @media (min-width: 1024px) {
      .sidebar-sticky {
        position: sticky;
        inset-block-start: 5.5rem;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperiencePageComponent {
  private readonly languageService = inject(LanguageService);

  readonly experience = this.languageService.select(EXPERIENCE_DATA);
}
