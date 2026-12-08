/**
 * Stagger delays for items that enter one after another (`stagger-*` in globals.css).
 * Written out in full (not built as `stagger-${index}`) so Tailwind can find the class names.
 */
const STAGGER_CLASSES = [
  'stagger-0',
  'stagger-1',
  'stagger-2',
  'stagger-3',
  'stagger-4',
  'stagger-5',
] as const;

/** Returns the delay class for a list item; items past the last step share the longest delay. */
export function getStaggerClass(index: number) {
  const lastIndex = STAGGER_CLASSES.length - 1;
  return STAGGER_CLASSES[Math.min(Math.max(index, 0), lastIndex)];
}
