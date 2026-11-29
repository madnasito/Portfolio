import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { HomeDirectoryComponent } from '../../components/home-directory/home-directory.component';
import { MetricsStripComponent } from '../../components/metrics-strip/metrics-strip.component';

@Component({
  selector: 'app-portfolio-home',
  imports: [HeroComponent, MetricsStripComponent, HomeDirectoryComponent],
  templateUrl: './portfolio-home.component.html',
  styleUrl: './portfolio-home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioHomeComponent {}
