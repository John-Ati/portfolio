import { TestBed } from '@angular/core/testing';
import { SITE_CONFIG } from '../../core/config/site-config';
import type { SiteConfig } from '../../core/config/site-config.model';
import { Contact } from './contact';

const baseConfig: SiteConfig = {
  siteUrl: null,
  contactEmail: null,
  githubUrl: null,
  linkedinUrl: null,
  currentRole: 'Desarrollador Full Stack',
  currentRoleStart: 'Junio 2023',
  assets: {
    profilePhoto: null,
    cv: null,
    certificates: {},
    projectImages: {},
    institutionLogos: {},
  },
};

function render(config: Partial<SiteConfig>): HTMLElement {
  TestBed.configureTestingModule({
    imports: [Contact],
    providers: [{ provide: SITE_CONFIG, useValue: { ...baseConfig, ...config } }],
  });
  const fixture = TestBed.createComponent(Contact);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('Contact', () => {
  it('hides channels that are not configured', () => {
    const element = render({});
    expect(element.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(element.textContent).not.toContain('github');
    expect(element.textContent).toContain('Ecuador');
  });

  it('shows real email and profile links when configured', () => {
    const element = render({
      contactEmail: 'dev@example.com',
      githubUrl: 'https://github.com/example',
      linkedinUrl: 'https://www.linkedin.com/in/example',
    });
    expect(element.querySelector('a[href="mailto:dev@example.com"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://github.com/example"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://www.linkedin.com/in/example"]')).not.toBeNull();
  });

  it('has no form that could pretend to send messages', () => {
    expect(render({ contactEmail: 'dev@example.com' }).querySelector('form')).toBeNull();
  });
});
