import { TestBed } from '@angular/core/testing';
import { SITE_CONFIG } from '../../core/config/site-config';
import { TechIcon } from './tech-icon';

describe('TechIcon', () => {
  function render(iconKey?: string): HTMLElement {
    const config = TestBed.inject(SITE_CONFIG);
    TestBed.resetTestingModule();
    const assets = { ...config.assets, skillIcons: { 'own-n8n': 'assets/icons/own-n8n.svg' } };
    TestBed.configureTestingModule({
      providers: [{ provide: SITE_CONFIG, useValue: { ...config, assets } }],
    });
    const fixture = TestBed.createComponent(TechIcon);
    fixture.componentRef.setInput('name', 'n8n');
    fixture.componentRef.setInput('iconKey', iconKey);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('shows the uploaded file, the brand icon, or the letters of the name', () => {
    expect(render('own-n8n').querySelector('img')?.getAttribute('src')).toBe(
      'assets/icons/own-n8n.svg',
    );
    expect(render('n8n').querySelector('svg')).not.toBeNull();
    expect(render('own-gone').textContent?.trim()).toBe('N8');
  });
});
