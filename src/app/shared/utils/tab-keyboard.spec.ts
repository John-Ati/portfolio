import { describe, expect, it } from 'vitest';
import { nextTabIndex } from './tab-keyboard';

describe('nextTabIndex', () => {
  it('wraps forward and backward', () => {
    expect(nextTabIndex('ArrowRight', 2, 3)).toBe(0);
    expect(nextTabIndex('ArrowLeft', 0, 3)).toBe(2);
  });

  it('jumps to the first and last tab', () => {
    expect(nextTabIndex('Home', 2, 3)).toBe(0);
    expect(nextTabIndex('End', 0, 3)).toBe(2);
  });

  it('ignores other keys', () => {
    expect(nextTabIndex('Enter', 1, 3)).toBeNull();
  });
});
