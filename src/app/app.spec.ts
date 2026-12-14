import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID, REQUEST } from '@angular/core';
import { DeferBlockState, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { FeaturedProjectComponent } from './components/featured-project/featured-project.component';
import { GamedevLabComponent } from './components/gamedev-lab/gamedev-lab.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SkillsMatrixComponent } from './components/skills-matrix/skills-matrix.component';
import { PERSONAL_CONTACT } from './data/portfolio.data';
import { ExperiencePageComponent } from './pages/experience/experience-page.component';
import {
  LanguageService,
  detectLanguageFromAcceptHeader,
  detectLanguageFromNavigator,
} from './services/language.service';

describe('Senior Portfolio Multi-Page Application', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    document.documentElement.lang = 'es';
    vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['es-ES', 'en-US']);
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('es-ES');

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

  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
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

  it('should filter GameDev lab projects by dimension and render 2D/3D gameplay videos', () => {
    const fixture = TestBed.createComponent(GamedevLabComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    expect(cmp.visibleProjects().length).toBe(2);
    expect(cmp.visibleProjects().map((p) => p.id)).toEqual(['topdown-2d', 'godot4-3d']);

    const videos = Array.from(el.querySelectorAll('video'));
    expect(videos.length).toBe(2);

    // Above-the-fold first video omits loading="lazy" so poster renders eagerly; second defers
    expect(videos[0].getAttribute('poster')).toBe('/images/2d-game-poster.webp');
    expect(videos[0].getAttribute('preload')).toBe('none');
    expect(videos[0].getAttribute('loading')).toBeNull();
    expect(videos[0].querySelector('source')?.getAttribute('src')).toBe('/videos/2d_game.mp4');

    expect(videos[1].getAttribute('poster')).toBe('/images/3d-game-poster.webp');
    expect(videos[1].getAttribute('preload')).toBe('none');
    expect(videos[1].getAttribute('loading')).toBe('lazy');
    expect(videos[1].querySelector('source')?.getAttribute('src')).toBe('/videos/3d_game.mp4');

    cmp.setVisualMode('topdown-2d', 'diagram');
    fixture.detectChanges();
    expect(el.textContent).toContain('TRONCO LEJOS');
    expect(cmp.getVisualMode('godot4-3d')).toBe('video');

    const langService = TestBed.inject(LanguageService);
    langService.setLanguage('en');
    fixture.detectChanges();
    expect(el.textContent).toContain('TRUNK FAR');
    expect(el.textContent).not.toContain('TRONCO LEJOS');
    langService.setLanguage('es');
    fixture.detectChanges();

    cmp.setFilter('3d');
    fixture.detectChanges();
    expect(cmp.visibleProjects().length).toBe(1);
    expect(cmp.visibleProjects()[0].id).toBe('godot4-3d');
    expect(el.querySelector('video')?.getAttribute('loading')).toBeNull();
  });

  it('should open deferred command palette from navbar trigger and filter commands', async () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;

    expect(cmp.isCommandPaletteOpen()).toBe(false);
    cmp.openCommandPalette();
    fixture.detectChanges();

    const deferBlocks = await fixture.getDeferBlocks();
    expect(deferBlocks.length).toBe(1);
    await deferBlocks[0].render(DeferBlockState.Complete);
    fixture.detectChanges();

    const dialog = (fixture.nativeElement as HTMLElement).querySelector('dialog.cmd-dialog');
    expect(dialog).toBeTruthy();
    expect(dialog?.textContent).toContain('Madnolia');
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

  it('should detect device language from navigator/headers and put detected option first in navbar', async () => {
    expect(detectLanguageFromAcceptHeader('en-US,en;q=0.9,es;q=0.8')).toBe('en');
    expect(detectLanguageFromAcceptHeader('fr-FR,fr;q=0.9,en-GB;q=0.8,es;q=0.7')).toBe('en');
    expect(detectLanguageFromAcceptHeader('es-VE,es;q=0.9,en;q=0.8')).toBe('es');
    expect(detectLanguageFromAcceptHeader('pt-BR,fr;q=0.8')).toBe('es');

    expect(detectLanguageFromNavigator({ languages: ['en-GB', 'es-ES'], language: 'en-GB' })).toBe('en');
    expect(detectLanguageFromNavigator({ languages: [], language: 'es-419' })).toBe('es');

    // Browser device in English on first visit puts EN first and active in navbar
    TestBed.resetTestingModule();
    window.localStorage.clear();
    document.documentElement.lang = 'es';
    vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['en-US', 'es-ES']);
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US');

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const langService = TestBed.inject(LanguageService);
    expect(langService.language()).toBe('en');
    expect(langService.languageOptions()).toEqual(['en', 'es']);
    expect(document.documentElement.lang).toBe('en');

    const langButtons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.lang-btn'),
    );
    expect(langButtons.map((btn) => btn.textContent?.trim())).toEqual(['EN', 'ES']);
    expect(langButtons[0].getAttribute('aria-pressed')).toBe('true');

    // SSR Accept-Language header detection with server platform
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        {
          provide: REQUEST,
          useValue: new Request('https://madna.tech/', {
            headers: { 'Accept-Language': 'en-US,en;q=0.9,es;q=0.5' },
          }),
        },
      ],
    });
    const serverLangService = TestBed.inject(LanguageService);
    expect(serverLangService.language()).toBe('en');
    expect(serverLangService.languageOptions()).toEqual(['en', 'es']);
  });
});
