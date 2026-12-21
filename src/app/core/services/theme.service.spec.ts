import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => localStorage.removeItem('theme'));

  it('defaults to dark and cycles dark -> light -> system -> dark, persisting the choice', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.mode()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');

    service.cycle();
    expect(service.mode()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    service.cycle();
    expect(service.mode()).toBe('system');
    expect(localStorage.getItem('theme')).toBe('system');

    service.cycle();
    expect(service.mode()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});
