/**
 * Arrow/Home/End navigation for ARIA tablists (WAI-ARIA Authoring Practices).
 * Returns the new index, or null when the key is not handled.
 */
export function nextTabIndex(key: string, current: number, count: number): number | null {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (current + 1) % count;
    case 'ArrowLeft':
    case 'ArrowUp':
      return (current - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}

/** Moves focus to the tab with the given index inside the tablist that triggered the event. */
export function focusTab(event: KeyboardEvent, index: number): void {
  const list = (event.currentTarget as HTMLElement | null)?.closest('[role="tablist"]');
  list?.querySelectorAll<HTMLElement>('[role="tab"]')[index]?.focus();
}
