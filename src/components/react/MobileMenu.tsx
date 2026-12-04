import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Icon } from "@/components/react/atom/icon";
import { Wordmark } from "@/components/react/HeaderIcon";
import { cn } from "cn";

const MENU_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Me" },
];

/** Matches the breakpoint where the inline desktop links take over (Tailwind `sm:`). */
const DESKTOP_QUERY = "(min-width: 640px)";

/** Same first-segment matching as HeaderLink.astro. */
function isLinkActive(href: string, pathname: string) {
  const path = pathname.replace(import.meta.env.BASE_URL, "");
  const subpath = path.match(/[^\/]+/g);
  return href === path || href === "/" + (subpath?.[0] || "");
}

/**
 * Mobile-only header menu: the wordmark + chevron act as the trigger for a
 * full-screen dialog. The header itself is raised above the dialog overlay,
 * so the trigger and the dark-mode toggle stay interactive while open.
 */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    // The header island survives soft navigation via `transition:persist`,
    // so close the menu when the page it covers is swapped out.
    const closeOnSwap = () => {
      setPathname(window.location.pathname);
      setOpen(false);
    };
    // Above the breakpoint the trigger is hidden and the inline links show,
    // so a menu left open would otherwise be unreachable.
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    setPathname(window.location.pathname);

    const desktop = window.matchMedia(DESKTOP_QUERY);
    document.addEventListener("astro:after-swap", closeOnSwap);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("astro:after-swap", closeOnSwap);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="group flex cursor-pointer items-center justify-center rounded-xs font-mono text-xl select-none"
          >
            <Wordmark compact />
            <Icon
              name="chevronDown"
              size={16}
              className={cn(
                "ml-1 text-neutral-500 transition-transform duration-200 ease-in-out motion-reduce:transition-none group-hover:text-amber-500 dark:text-neutral-400 group-hover:dark:text-amber-400",
                open && "rotate-180",
              )}
            />
          </button>
        }
      />
      <DialogContent
        showCloseButton={false}
        onClick={(event) => {
          // Tapping the panel around the links dismisses the menu.
          if (event.target instanceof Element && !event.target.closest("a")) {
            setOpen(false);
          }
        }}
        className="fixed inset-0 flex w-full max-w-none translate-x-0 translate-y-0 flex-col gap-6 overflow-y-auto rounded-none bg-background p-0 pt-14 text-base text-foreground ring-0 sm:max-w-none"
      >
        <DialogTitle className="sr-only">Navigation menu</DialogTitle>
        <nav className="flex flex-col gap-1 p-4">
          {MENU_LINKS.map(({ href, label }) => {
            const active = isLinkActive(href, pathname);

            return (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xs px-3 py-3 text-xl hover:bg-amber-500 active:bg-amber-500 hover:dark:bg-amber-400 hover:dark:text-neutral-900 active:dark:bg-amber-400 active:dark:text-neutral-900",
                  active && "font-bold underline",
                )}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </DialogContent>
    </Dialog>
  );
}
