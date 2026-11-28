import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../components/hero/hero.component';
import { MetricsStripComponent } from '../../components/metrics-strip/metrics-strip.component';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-portfolio-home',
  imports: [RouterLink, HeroComponent, MetricsStripComponent],
  templateUrl: './portfolio-home.component.html',
  styleUrl: './portfolio-home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioHomeComponent {
  private readonly languageService = inject(LanguageService);

  readonly home = computed(() => this.languageService.content().home);
  readonly contactCtaLabel = computed(() => this.languageService.content().navbar.ctaLabel);
}
