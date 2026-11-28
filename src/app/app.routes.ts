import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { routeKey: 'home' },
    loadComponent: () =>
      import('./pages/portfolio-home/portfolio-home.component').then(
        (m) => m.PortfolioHomeComponent,
      ),
  },
  {
    path: 'projects',
    data: { routeKey: 'projects' },
    loadComponent: () =>
      import('./components/featured-project/featured-project.component').then(
        (m) => m.FeaturedProjectComponent,
      ),
  },
  {
    path: 'experience',
    data: { routeKey: 'experience' },
    loadComponent: () =>
      import('./pages/experience/experience-page.component').then(
        (m) => m.ExperiencePageComponent,
      ),
  },
  {
    path: 'lab',
    data: { routeKey: 'lab' },
    loadComponent: () =>
      import('./components/gamedev-lab/gamedev-lab.component').then(
        (m) => m.GamedevLabComponent,
      ),
  },
  {
    path: 'stack',
    data: { routeKey: 'stack' },
    loadComponent: () =>
      import('./components/skills-matrix/skills-matrix.component').then(
        (m) => m.SkillsMatrixComponent,
      ),
  },
  {
    path: 'contact',
    data: { routeKey: 'contact' },
    loadComponent: () =>
      import('./components/contact-section/contact-section.component').then(
        (m) => m.ContactSectionComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
