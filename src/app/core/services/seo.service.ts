import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site-config';
import type { NavItem } from '../navigation';
import { PORTFOLIO_CONTENT } from '../content/portfolio-content';

/** Sets title, description, canonical, Open Graph and JSON-LD. Runs during prerender too. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly config = inject(SITE_CONFIG);
  private readonly content = inject(PORTFOLIO_CONTENT);

  /** @param section Section shown by the current route; the home section uses the base title. */
  apply(section?: NavItem): void {
    const PROFILE = this.content.profile;
    const baseTitle = `${PROFILE.fullName} | ${PROFILE.title} · ${this.config.currentRole}`;
    const pageTitle = section?.path ? `${section.label} | ${PROFILE.fullName}` : baseTitle;
    const description = PROFILE.headline;
    const url = this.config.siteUrl ? `${this.config.siteUrl}/${section?.path ?? ''}` : null;
    const image =
      this.config.siteUrl && this.config.assets.profilePhoto
        ? `${this.config.siteUrl}/${this.config.assets.profilePhoto}`
        : null;

    this.title.setTitle(pageTitle);
    const tags: { name?: string; property?: string; content: string }[] = [
      { name: 'description', content: description },
      { name: 'author', content: PROFILE.fullName },
      { property: 'og:type', content: 'profile' },
      { property: 'og:locale', content: 'es_EC' },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: description },
      { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: description },
    ];
    if (url) tags.push({ property: 'og:url', content: url });
    if (image) {
      tags.push(
        { property: 'og:image', content: image },
        { name: 'twitter:image', content: image },
      );
    }
    for (const tag of tags) {
      this.meta.updateTag(tag, tag.name ? `name="${tag.name}"` : `property="${tag.property}"`);
    }

    if (url) this.setCanonical(url);
    this.setJsonLd(url);
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(url: string | null): void {
    const sameAs = [this.config.githubUrl, this.config.linkedinUrl].filter(
      (value): value is string => !!value,
    );
    const employer = this.content.experience.find((item) => item.current)?.company;
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: this.content.profile.fullName,
      jobTitle: this.config.currentRole,
      description: this.content.profile.headline,
      ...(url ? { url } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      address: { '@type': 'PostalAddress', addressCountry: 'EC' },
      ...(employer ? { worksFor: { '@type': 'Organization', name: employer } } : {}),
      alumniOf: this.content.education
        .filter((item) => !item.inProgress)
        .map((item) => ({
          '@type': 'CollegeOrUniversity',
          name: item.institution,
        })),
    };
    let script = this.document.getElementById('person-jsonld');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'person-jsonld';
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    // JSON.stringify escapes quotes; also escape "<" so the content cannot close the script tag.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
