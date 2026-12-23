import { InjectionToken } from '@angular/core';
import content from '../../../../content/portfolio.json';
import files from '../../../../content/files.json';
import { GENERATED_SITE_CONFIG } from './site-config.generated';
import type { SiteAssets, SiteConfig } from './site-config.model';

/** The contact data of the content; a `null` keeps the value of the environment. */
export interface PublishedContact {
  readonly email: string | null;
  readonly githubUrl: string | null;
  readonly linkedinUrl: string | null;
  readonly currentRole: string | null;
}
/** A file uploaded in the admin panel. `owner` is the id of its item. */
export interface PublishedFile {
  readonly kind: 'photo' | 'cv' | 'certificate' | 'project' | 'institution' | 'icon';
  readonly owner: string;
  readonly name: string;
}

export function siteConfigOf(
  contact: PublishedContact,
  published: readonly PublishedFile[],
  base: SiteConfig = GENERATED_SITE_CONFIG,
): SiteConfig {
  const pathOf = ({ name }: PublishedFile) => `api/files/${name}`;
  const one = (kind: PublishedFile['kind']) => {
    const found = published.find((file) => file.kind === kind);
    return found ? pathOf(found) : null;
  };
  const all = (kind: PublishedFile['kind']) =>
    Object.fromEntries(
      published.filter((file) => file.kind === kind).map((file) => [file.owner, pathOf(file)]),
    );
  const assets: SiteAssets = {
    profilePhoto: one('photo') ?? base.assets.profilePhoto,
    cv: one('cv') ?? base.assets.cv,
    certificates: { ...base.assets.certificates, ...all('certificate') },
    projectImages: { ...base.assets.projectImages, ...all('project') },
    institutionLogos: { ...base.assets.institutionLogos, ...all('institution') },
    skillIcons: { ...base.assets.skillIcons, ...all('icon') },
  };
  return {
    siteUrl: base.siteUrl,
    contactEmail: contact.email ?? base.contactEmail,
    githubUrl: contact.githubUrl ?? base.githubUrl,
    linkedinUrl: contact.linkedinUrl ?? base.linkedinUrl,
    currentRole: contact.currentRole ?? base.currentRole,
    assets,
  };
}

export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => siteConfigOf(content.contact, files as readonly PublishedFile[]),
});
