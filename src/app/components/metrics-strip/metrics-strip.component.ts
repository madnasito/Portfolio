import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-metrics-strip',
  imports: [],
  templateUrl: './metrics-strip.component.html',
  styleUrl: './metrics-strip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricsStripComponent {
  private readonly languageService = inject(LanguageService);

  readonly metrics = computed(() => this.languageService.content().metrics);
}
