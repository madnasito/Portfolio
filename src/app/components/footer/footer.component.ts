import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly languageService = inject(LanguageService);

  readonly contact = this.languageService.contact;
  readonly navItems = computed(() => this.languageService.content().navbar.items);
  readonly contactCtaLabel = computed(() => this.languageService.content().navbar.ctaLabel);
  readonly footer = computed(() => this.languageService.content().footer);
  readonly currentYear = new Date().getFullYear();
}
