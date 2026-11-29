import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ABOUT_DATA } from '../../data/sections/experience.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about-section',
  imports: [],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSectionComponent {
  private readonly languageService = inject(LanguageService);

  readonly contact = this.languageService.contact;
  readonly about = this.languageService.select(ABOUT_DATA);
}
