import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EXPERIENCE_DATA } from '../../data/sections/experience.data';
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

  readonly experience = this.languageService.select(EXPERIENCE_DATA);
}
