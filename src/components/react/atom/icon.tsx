import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Code,
  Construction,
  ExternalLink,
  Info,
  Monitor,
  Moon,
  Palette,
  Sun,
  TriangleAlert,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

/**
 * Single lookup table between our icon names and the underlying icon set.
 *
 * Swapping the 3rd-party icon library only requires changing the import above
 * and the values in this map — call sites stay untouched.
 */
const ICONS = {
  info: Info,
  warning: TriangleAlert,
  construction: Construction,
  code: Code,
  palette: Palette,
  externalLink: ExternalLink,
  monitor: Monitor,
  sun: Sun,
  moon: Moon,
  // Used by the shadcn dropdown-menu primitive.
  chevronRight: ChevronRight,
  // Mobile header menu trigger.
  chevronDown: ChevronDown,
  check: Check,
  // Alias kept for internal links that open in a new tab.
  openInNew: ArrowUpRight,
} as const satisfies Record<string, ComponentType<LucideProps>>;

export type IconName = keyof typeof ICONS;

export interface IconProps extends Omit<LucideProps, "name"> {
  /** Name of the icon to render. */
  name: IconName;
  /**
   * Accepts the `class` attribute used by `.astro` call sites, which React
   * would otherwise ignore. `className` takes precedence when both are given.
   */
  class?: string;
}

/**
 * Centralized icon component.
 *
 * Rendered server-side by Astro when used in `.astro` files (no `client:*`
 * directive needed), so it adds no client-side JavaScript.
 */
export function Icon({ name, class: cssClass, className, ...rest }: IconProps) {
  const Component = ICONS[name];

  return (
    <Component
      aria-hidden="true"
      focusable="false"
      {...rest}
      className={[cssClass, className].filter(Boolean).join(" ") || undefined}
    />
  );
}
