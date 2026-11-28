import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { ExperienceTimelineComponent } from '../../components/experience-timeline/experience-timeline.component';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-experience-page',
  imports: [AboutSectionComponent, ExperienceTimelineComponent],
  template: `
    <section class="page-shell" aria-labelledby="experience-heading">
      <div class="container-shell">
        <header class="page-header">
          <span class="page-index">{{ experience().pageIndex }}</span>
          <h1 id="experience-heading" class="page-title" tabindex="-1">
            {{ experience().pageTitle }}
          </h1>
          <p class="page-subtitle">{{ experience().pageSubtitle }}</p>
        </header>

        <div class="experience-layout">
          <div class="sidebar-col">
            <app-about-section />
          </div>
          <div class="timeline-col">
            <app-experience-timeline />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .experience-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2.5rem;
      align-items: start;
    }

    @media (min-width: 960px) {
      .experience-layout {
        grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.35fr);
        gap: 3.5rem;
      }

      .sidebar-col {
        position: sticky;
        inset-block-start: 5.5rem;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperiencePageComponent {
  private readonly languageService = inject(LanguageService);

  readonly experience = computed(() => this.languageService.content().experience);
}
