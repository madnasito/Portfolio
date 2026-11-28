import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { GameDevFilterId } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-gamedev-lab',
  imports: [],
  templateUrl: './gamedev-lab.component.html',
  styleUrl: './gamedev-lab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamedevLabComponent {
  private readonly languageService = inject(LanguageService);

  readonly gameDev = computed(() => this.languageService.content().gameDev);
  readonly selectedFilter = signal<GameDevFilterId>('all');

  readonly visibleProjects = computed(() => {
    const filter = this.selectedFilter();
    const projects = this.gameDev().projects;
    if (filter === 'all') {
      return projects;
    }
    return projects.filter((project) => project.filterCategory === filter);
  });

  setFilter(filter: GameDevFilterId): void {
    this.selectedFilter.set(filter);
  }
}
