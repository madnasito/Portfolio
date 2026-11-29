import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SKILLS_DATA } from '../../data/sections/skills.data';
import { SkillDomainFilter } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-skills-matrix',
  imports: [],
  templateUrl: './skills-matrix.component.html',
  styleUrl: './skills-matrix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsMatrixComponent {
  private readonly languageService = inject(LanguageService);

  readonly skills = this.languageService.select(SKILLS_DATA);
  readonly selectedDomain = signal<SkillDomainFilter>('all');

  readonly filteredCategories = computed(() => {
    const domain = this.selectedDomain();
    const categories = this.skills().categories;
    if (domain === 'all') {
      return categories;
    }
    return categories.filter((category) => category.domain === domain);
  });

  selectDomain(domain: SkillDomainFilter): void {
    this.selectedDomain.set(domain);
  }
}
