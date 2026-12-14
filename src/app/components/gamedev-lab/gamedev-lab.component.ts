import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { GAMEDEV_DATA } from '../../data/sections/gamedev.data';
import { GameDevFilterId } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';

export type GameDevVisualMode = 'video' | 'diagram';

@Component({
  selector: 'app-gamedev-lab',
  imports: [],
  templateUrl: './gamedev-lab.component.html',
  styleUrl: './gamedev-lab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamedevLabComponent {
  private readonly languageService = inject(LanguageService);

  readonly gameDev = this.languageService.select(GAMEDEV_DATA);
  readonly selectedFilter = signal<GameDevFilterId>('all');
  readonly visualModes = signal<Readonly<Record<string, GameDevVisualMode>>>({});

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

  getVisualMode(projectId: string): GameDevVisualMode {
    return this.visualModes()[projectId] ?? 'video';
  }

  setVisualMode(projectId: string, mode: GameDevVisualMode): void {
    this.visualModes.update((modes) => ({
      ...modes,
      [projectId]: mode,
    }));
  }

  formatLines(lines: readonly string[]): string {
    return lines.join('\n');
  }
}
