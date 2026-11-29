import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PERSONAL_CONTACT } from '../data/sections/shell.data';
import { PageRouteKey, SiteShellContent } from '../models/portfolio.model';

const JSON_LD_ELEMENT_ID = 'person-jsonld-schema';
const SITE_BASE_URL = 'https://madna.tech';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  updateMetadata(content: SiteShellContent, routeKey: PageRouteKey = 'home'): void {
    const { seo } = content;
    const routeSeo = seo.routes[routeKey] ?? seo;

    this.title.setTitle(routeSeo.title);

    this.meta.updateTag({ name: 'description', content: routeSeo.description });
    this.meta.updateTag({
      name: 'keywords',
      content:
        'Senior Software Architect, Full-Stack Architect, Angular SSR, NestJS, .NET, SQL Server Tuning, Anthropic MCP, Claude AI, Flutter Offline-First, P2P Networking, Madnolia, Godot',
    });
    this.meta.updateTag({
      name: 'author',
      content: `${PERSONAL_CONTACT.brandName} · ${PERSONAL_CONTACT.fullName}`,
    });

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: routeSeo.title });
    this.meta.updateTag({ property: 'og:description', content: routeSeo.description });
    this.meta.updateTag({ property: 'og:locale', content: seo.ogLocale });
    this.meta.updateTag({ property: 'og:url', content: SITE_BASE_URL });
    this.meta.updateTag({ property: 'og:site_name', content: PERSONAL_CONTACT.brandName });

    // Twitter Cards
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: routeSeo.title });
    this.meta.updateTag({ name: 'twitter:description', content: routeSeo.description });

    this.upsertPersonJsonLd(content);
  }

  private upsertPersonJsonLd(content: SiteShellContent): void {
    const sameAs = [PERSONAL_CONTACT.linkedInUrl, PERSONAL_CONTACT.githubUrl].filter((url) =>
      url.startsWith('http'),
    );

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PERSONAL_CONTACT.fullName,
      alternateName: PERSONAL_CONTACT.brandName,
      jobTitle: content.seo.jobTitle,
      description: content.seo.personDescription,
      email: PERSONAL_CONTACT.email,
      url: SITE_BASE_URL,
      ...(sameAs.length > 0 ? { sameAs } : {}),
      knowsAbout: [
        'Software Architecture',
        'Anthropic MCP (Model Context Protocol)',
        'Agentic AI Systems',
        'SQL Server Performance Tuning',
        'Angular SSR & Signals',
        'NestJS',
        '.NET & Entity Framework',
        'Flutter Mobile Offline-First (MVVM & BLoC)',
        'P2P Virtual LAN Networking',
        'MongoDB',
        'Docker & Linux',
        'Godot Engine 2D & 3D',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'J Software',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': SITE_BASE_URL,
      },
    };

    const existingScript = this.document.getElementById(JSON_LD_ELEMENT_ID);
    if (existingScript) {
      existingScript.textContent = JSON.stringify(jsonLd);
      return;
    }

    const script = this.document.createElement('script');
    script.id = JSON_LD_ELEMENT_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    this.document.head.appendChild(script);
  }
}
