/**
 * Minimal className utility — merges truthy class strings.
 * Replace with `clsx` + `tailwind-merge` if you add Tailwind later.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
