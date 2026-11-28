import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-experience-timeline',
  imports: [],
  templateUrl: './experience-timeline.component.html',
  styleUrl: './experience-timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceTimelineComponent {
  private readonly languageService = inject(LanguageService);

  readonly experience = computed(() => this.languageService.content().experience);
}
