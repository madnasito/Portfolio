export type LanguageCode = 'es' | 'en';

export type LocalizedData<T> = Readonly<Record<LanguageCode, T>>;

export type SkillDomainFilter =
  | 'all'
  | 'ai'
  | 'fullstack'
  | 'mobile'
  | 'databases'
  | 'devops'
  | 'gamedev';

export type ArchitectureLayerId = 'ai' | 'backend' | 'database' | 'client';

export type MadnoliaLayerId = 'backend' | 'mobile' | 'desktop';

export type GameDevFilterId = 'all' | '2d' | '3d';

export type PageRouteKey = 'home' | 'projects' | 'experience' | 'lab' | 'stack' | 'contact';

export interface PersonalContactConfig {
  readonly brandName: string;
  readonly fullName: string;
  readonly email: string;
  readonly linkedInUrl: string;
  readonly githubUrl: string;
  readonly cvPdfPaths: Readonly<Record<LanguageCode, string>>;
}

export interface NavItem {
  readonly path: string;
  readonly label: string;
}

export interface NavbarContent {
  readonly brandSubtitle: string;
  readonly primaryNavAriaLabel: string;
  readonly menuButtonLabel: string;
  readonly openMenuLabel: string;
  readonly closeMenuLabel: string;
  readonly languageSwitcherLabel: string;
  readonly ctaLabel: string;
  readonly items: readonly NavItem[];
}

export interface ArchitectureLayerSpec {
  readonly id: ArchitectureLayerId;
  readonly index: string;
  readonly nodeLabel: string;
  readonly protocolTag: string;
  readonly title: string;
  readonly summary: string;
  readonly stackSummary: string;
  readonly telemetrySample: string;
  readonly latencyMetric: string;
  readonly targetPath: string;
  readonly accent: 'violet' | 'cyan' | 'emerald';
}

export interface HeroContent {
  readonly availabilityBadge: string;
  readonly roleTitle: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly subtitle: string;
  readonly primaryCta: string;
  readonly primaryCtaPath: string;
  readonly secondaryCta: string;
  readonly commandHint: string;
  readonly terminalTitle: string;
  readonly terminalStatusLive: string;
  readonly terminalStatusPaused: string;
  readonly pauseTraceLabel: string;
  readonly resumeTraceLabel: string;
  readonly architectureTitle: string;
  readonly telemetryPrefix: string;
  readonly layers: readonly ArchitectureLayerSpec[];
}

export interface ImpactMetric {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly accent: 'cyan' | 'emerald' | 'violet';
}

export interface MetricsSectionContent {
  readonly sectionTitle: string;
  readonly items: readonly ImpactMetric[];
}

export interface PageCard {
  readonly index: string;
  readonly path: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
}

export interface HomeContent {
  readonly directoryTitle: string;
  readonly directorySubtitle: string;
  readonly exploreLabel: string;
  readonly spotlightTag: string;
  readonly spotlightTitle: string;
  readonly spotlightSummary: string;
  readonly spotlightMetrics: readonly string[];
  readonly spotlightCta: string;
  readonly pageCards: readonly PageCard[];
  readonly closingTitle: string;
  readonly closingCtaLabel: string;
}

export interface AboutMilestone {
  readonly badge: string;
  readonly title: string;
}

export interface AboutContent {
  readonly sectionTitle: string;
  readonly paragraphs: readonly string[];
  readonly principlesTitle: string;
  readonly principles: readonly string[];
  readonly milestones: readonly AboutMilestone[];
}

export interface MadnoliaArchitectureTab {
  readonly id: MadnoliaLayerId;
  readonly label: string;
  readonly shortBadge: string;
  readonly headline: string;
  readonly accent: 'cyan' | 'emerald' | 'violet';
  readonly stackSummary: string;
  readonly achievements: readonly string[];
  readonly architecturalMetric: string;
}

export interface CaseStudyDecision {
  readonly challenge: string;
  readonly decision: string;
  readonly outcome: string;
}

export interface FeaturedProjectContent {
  readonly pageIndex: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly statusLabel: string;
  readonly name: string;
  readonly tagline: string;
  readonly roleLabel: string;
  readonly role: string;
  readonly liveUrl: string;
  readonly liveLinkLabel: string;
  readonly openCaseStudyLabel: string;
  readonly closeCaseStudyLabel: string;
  readonly summary: string;
  readonly stackSummary: string;
  readonly tablistLabel: string;
  readonly tabs: readonly MadnoliaArchitectureTab[];
  readonly modalTitle: string;
  readonly modalSubtitle: string;
  readonly modalTopologyLabel: string;
  readonly modalDecisionsTitle: string;
  readonly modalDecisions: readonly CaseStudyDecision[];
  readonly modalHighlightsTitle: string;
  readonly modalHighlights: readonly string[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly period: string;
  readonly role: string;
  readonly summary: string;
  readonly impactHighlight: string;
  readonly achievements: readonly string[];
  readonly stackSummary: string;
  readonly highlightAccent: 'cyan' | 'emerald' | 'violet';
}

export interface ExperienceSectionContent {
  readonly pageIndex: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly detailsLabel: string;
  readonly items: readonly ExperienceItem[];
}

export interface GameDevDiagramNode {
  readonly title: string;
  readonly subtitle?: string;
}

export interface GameDevVideoMedia {
  readonly src: string;
  readonly posterSrc: string;
  readonly width: number;
  readonly height: number;
  readonly title: string;
  readonly diagramTitle: string;
  readonly diagramNodes: readonly [GameDevDiagramNode, GameDevDiagramNode, GameDevDiagramNode];
  readonly ariaLabel: string;
  readonly fallbackText: string;
}

export interface GameDevProject {
  readonly id: string;
  readonly filterCategory: Exclude<GameDevFilterId, 'all'>;
  readonly title: string;
  readonly year: string;
  readonly statusBadge: string;
  readonly engineLabel: string;
  readonly stackSummary: string;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly telemetryPreviewTitle: string;
  readonly telemetryPreviewLines: readonly string[];
  readonly video?: GameDevVideoMedia;
}

export interface GameDevFilterOption {
  readonly id: GameDevFilterId;
  readonly label: string;
}

export interface GameDevSectionContent {
  readonly pageIndex: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly filterAriaLabel: string;
  readonly visualModeAriaLabel: string;
  readonly videoTabLabel: string;
  readonly diagramTabLabel: string;
  readonly filters: readonly GameDevFilterOption[];
  readonly projects: readonly GameDevProject[];
}

export interface SkillCategoryCard {
  readonly id: string;
  readonly domain: Exclude<SkillDomainFilter, 'all'>;
  readonly title: string;
  readonly badge: string;
  readonly skills: readonly string[];
}

export interface SkillFilterOption {
  readonly id: SkillDomainFilter;
  readonly label: string;
}

export interface SkillsSectionContent {
  readonly pageIndex: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly filterAriaLabel: string;
  readonly countLabel: string;
  readonly filters: readonly SkillFilterOption[];
  readonly categories: readonly SkillCategoryCard[];
}

export interface ContactFormLabels {
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly nameHint: string;
  readonly nameRequiredError: string;
  readonly nameMinError: string;
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly emailHint: string;
  readonly emailRequiredError: string;
  readonly emailFormatError: string;
  readonly companyLabel: string;
  readonly companyPlaceholder: string;
  readonly companyHint: string;
  readonly topicLabel: string;
  readonly topics: readonly { readonly value: string; readonly label: string }[];
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly messageHint: string;
  readonly messageRequiredError: string;
  readonly messageMinError: string;
  readonly submitLabel: string;
  readonly submittingLabel: string;
  readonly successTitle: string;
  readonly successDescription: string;
  readonly sendViaEmailClientLabel: string;
  readonly sendAnotherLabel: string;
  readonly validationSummaryPrefix: string;
}

export interface ContactSectionContent {
  readonly pageIndex: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly availabilityNote: string;
  readonly emailCardLabel: string;
  readonly copyEmailLabel: string;
  readonly emailCopiedFeedback: string;
  readonly emailCopyFailedFeedback: string;
  readonly directLinksTitle: string;
  readonly linkedInLabel: string;
  readonly githubLabel: string;
  readonly cvDownloadLabel: string;
  readonly form: ContactFormLabels;
}

export interface FooterContent {
  readonly tagline: string;
  readonly builtWith: string;
  readonly backToTopLabel: string;
  readonly copyrightNote: string;
}

export interface RouteSeoEntry {
  readonly title: string;
  readonly description: string;
}

export interface SeoMetadataContent {
  readonly title: string;
  readonly description: string;
  readonly jobTitle: string;
  readonly personDescription: string;
  readonly ogLocale: string;
  readonly routes: Readonly<Record<PageRouteKey, RouteSeoEntry>>;
}

export interface CommandPaletteAction {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly kind: 'route' | 'external' | 'copy-email' | 'download-cv' | 'toggle-lang';
  readonly target?: string;
}

export interface CommandPaletteContent {
  readonly triggerLabel: string;
  readonly title: string;
  readonly searchPlaceholder: string;
  readonly emptyLabel: string;
  readonly closeLabel: string;
  readonly actions: readonly CommandPaletteAction[];
}

export interface SiteShellContent {
  readonly language: LanguageCode;
  readonly skipToContentLabel: string;
  readonly seo: SeoMetadataContent;
  readonly navbar: NavbarContent;
  readonly commandPalette: CommandPaletteContent;
  readonly footer: FooterContent;
}

export interface PortfolioContent extends SiteShellContent {
  readonly hero: HeroContent;
  readonly metrics: MetricsSectionContent;
  readonly home: HomeContent;
  readonly featuredProject: FeaturedProjectContent;
  readonly about: AboutContent;
  readonly experience: ExperienceSectionContent;
  readonly gameDev: GameDevSectionContent;
  readonly skills: SkillsSectionContent;
  readonly contact: ContactSectionContent;
}
