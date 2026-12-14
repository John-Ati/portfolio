import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => localStorage.removeItem('theme'));

  it('cycles system -> light -> dark -> system, persisting explicit choices', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.mode()).toBe('system');

    service.cycle();
    expect(service.mode()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    service.cycle();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    service.cycle();
    expect(service.mode()).toBe('system');
    expect(localStorage.getItem('theme')).toBeNull();
  });
});
