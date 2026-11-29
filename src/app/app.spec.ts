import { DOCUMENT } from '@angular/common';
import { DeferBlockState, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { FeaturedProjectComponent } from './components/featured-project/featured-project.component';
import { GamedevLabComponent } from './components/gamedev-lab/gamedev-lab.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsMatrixComponent } from './components/skills-matrix/skills-matrix.component';
import { PERSONAL_CONTACT } from './data/portfolio.data';
import { ExperiencePageComponent } from './pages/experience/experience-page.component';
import { LanguageService } from './services/language.service';

describe('Senior Portfolio Multi-Page Application', () => {
  beforeEach(async () => {
    if (typeof globalThis.IntersectionObserver === 'undefined') {
      globalThis.IntersectionObserver = class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
        takeRecords(): IntersectionObserverEntry[] {
          return [];
        }
        readonly root = null;
        readonly rootMargin = '';
        readonly thresholds = [];
      } as unknown as typeof IntersectionObserver;
    }

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app shell and render Person JSON-LD SEO schema', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const deferBlocks = await fixture.getDeferBlocks();
    for (const block of deferBlocks) {
      await block.render(DeferBlockState.Complete);
    }
    fixture.detectChanges();
    const doc = TestBed.inject(DOCUMENT);
    const jsonLdEl = doc.getElementById('person-jsonld-schema');

    expect(fixture.componentInstance).toBeTruthy();
    expect(jsonLdEl).toBeTruthy();
    const parsed = JSON.parse(jsonLdEl?.textContent || '{}') as Record<string, unknown>;
    expect(parsed['@type']).toBe('Person');
    expect(parsed['name']).toBe(PERSONAL_CONTACT.fullName);
    expect(parsed['alternateName']).toBe(PERSONAL_CONTACT.brandName);
    expect(parsed['url']).toBe('https://madna.tech');
    expect(parsed['sameAs']).toEqual([
      PERSONAL_CONTACT.linkedInUrl,
      PERSONAL_CONTACT.githubUrl,
    ]);

    const hostEl = fixture.nativeElement as HTMLElement;
    const navbarText = hostEl.querySelector('header .navbar-brand')?.textContent ?? '';
    const footerText = hostEl.querySelector('footer')?.textContent ?? '';
    expect(navbarText).toContain(PERSONAL_CONTACT.brandName);
    expect(navbarText).not.toContain(PERSONAL_CONTACT.fullName);
    expect(footerText).toContain(PERSONAL_CONTACT.brandName);
    expect(footerText).not.toContain(PERSONAL_CONTACT.fullName);
  });

  it('should navigate across dedicated pages, update SEO titles, and mark active link with aria-current="page"', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const titleService = TestBed.inject(Title);

    await router.navigateByUrl('/projects');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.componentInstance.currentRouteKey()).toBe('projects');
    expect(titleService.getTitle()).toContain('Madnolia');
    const activeProjectLink = (fixture.nativeElement as HTMLElement).querySelector(
      'nav a[href="/projects"][aria-current="page"]',
    );
    expect(activeProjectLink).toBeTruthy();

    await router.navigateByUrl('/experience');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.componentInstance.currentRouteKey()).toBe('experience');
    expect(titleService.getTitle()).toContain('Experiencia');
  });

  it('should switch content reactively between Spanish and English via LanguageService', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    const langService = TestBed.inject(LanguageService);

    langService.setLanguage('es');
    fixture.detectChanges();
    expect(langService.shell().language).toBe('es');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Disponible');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('a[download]')?.getAttribute('href'),
    ).toBe('/cv/manuel-del-nogal-es.pdf');

    langService.setLanguage('en');
    fixture.detectChanges();
    expect(langService.shell().language).toBe('en');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Available');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('a[download]')?.getAttribute('href'),
    ).toBe('/cv/manuel-del-nogal-en.pdf');

    langService.setLanguage('es');
  });

  it('should switch Madnolia architecture tabs cleanly', async () => {
    const fixture = TestBed.createComponent(FeaturedProjectComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;

    expect(cmp.selectedTabId()).toBe('backend');
    cmp.selectTab('mobile');
    fixture.detectChanges();
    expect(cmp.selectedTabId()).toBe('mobile');

    const mobilePanel = (fixture.nativeElement as HTMLElement).querySelector(
      '[aria-labelledby="madnolia-tab-mobile"]',
    );
    expect(mobilePanel?.hasAttribute('hidden')).toBe(false);

    cmp.openCaseStudy();
    fixture.detectChanges();
    const modalDeferBlocks = await fixture.getDeferBlocks();
    expect(modalDeferBlocks.length).toBe(1);
    await modalDeferBlocks[0].render(DeferBlockState.Complete);
    fixture.detectChanges();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('app-case-study-dialog-content'),
    ).toBeTruthy();
  });

  it('should render Experience page with profile sidebar and progressive details disclosures', () => {
    const fixture = TestBed.createComponent(ExperiencePageComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const disclosures = el.querySelectorAll('details.tech-disclosure');

    expect(disclosures.length).toBe(4);
    expect(disclosures[0].hasAttribute('open')).toBe(true);
    expect(disclosures[1].hasAttribute('open')).toBe(false);
  });

  it('should filter skills matrix categories by domain using Signals', () => {
    const fixture = TestBed.createComponent(SkillsMatrixComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;

    expect(cmp.filteredCategories().length).toBe(8);
    cmp.selectDomain('ai');
    fixture.detectChanges();
    expect(cmp.filteredCategories().length).toBe(1);
    expect(cmp.filteredCategories()[0].id).toBe('ai-agents');
  });

  it('should filter GameDev lab projects by engine using Signals', () => {
    const fixture = TestBed.createComponent(GamedevLabComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;

    expect(cmp.visibleProjects().length).toBe(2);
    cmp.setFilter('godot4');
    fixture.detectChanges();
    expect(cmp.visibleProjects().length).toBe(1);
    expect(cmp.visibleProjects()[0].id).toBe('godot4-3d');
  });

  it('should validate contact form only after blur or submit attempt', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;

    expect(cmp.isFieldInvalid('email')).toBe(false);

    cmp.markBlurred('email');
    fixture.detectChanges();
    expect(cmp.isFieldInvalid('email')).toBe(true);

    const langService = TestBed.inject(LanguageService);
    const getCvHrefs = (): (string | null)[] =>
      Array.from(
        (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a[download]'),
      ).map((a) => a.getAttribute('href'));
    expect(getCvHrefs()).toEqual(['/cv/manuel-del-nogal-es.pdf']);

    langService.setLanguage('en');
    fixture.detectChanges();
    expect(getCvHrefs()).toEqual(['/cv/manuel-del-nogal-en.pdf']);
    langService.setLanguage('es');
    fixture.detectChanges();

    const topicOptions = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLOptionElement>('#contact-topic option'),
    ).map((opt) => opt.value);
    expect(topicOptions).toEqual(['job-offer', 'project']);
    expect(cmp.contactForm.controls.topic.value).toBe('job-offer');

    cmp.contactForm.patchValue({
      name: 'Elena Martinez',
      email: 'elena@company.com',
      company: 'Acme Tech',
      topic: 'project',
      message: 'We need an Anthropic MCP server architecture and SQL Server tuning audit.',
    });
    cmp.onSubmit();
    fixture.detectChanges();

    expect(cmp.formSubmitted()).toBe(true);
    expect(cmp.mailtoHref()).toContain('mailto:');

    cmp.resetForm();
    expect(cmp.contactForm.controls.topic.value).toBe('job-offer');
  });
});
