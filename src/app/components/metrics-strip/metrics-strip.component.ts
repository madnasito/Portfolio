import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { METRICS_DATA } from '../../data/sections/metrics.data';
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

  readonly metrics = this.languageService.select(METRICS_DATA);
}
