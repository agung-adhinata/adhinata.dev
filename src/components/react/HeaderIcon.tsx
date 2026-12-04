import { useEffect, useState } from "react";

const FULL_NAME = "Adhinata.";
const COMPACT_QUERY = "(max-width: 640px)";
const STAGGER_MS = 60;

/** First index kept when compact: "A" stays, "." always stays. */
const FIRST_REMOVABLE = 1;
/** Last index of "Adhinata" (inclusive). */
const LAST_REMOVABLE = FULL_NAME.length - 2;

function useIsCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY);
    setCompact(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return compact;
}

/**
 * The wordmark letters plus the DEV badge, without a wrapper element.
 *
 * The parent must carry the `group` class so the badge hover styles apply.
 */
export function Wordmark({ compact }: { compact: boolean }) {
  return (
    <>
      {FULL_NAME.split("").map((char, i) => {
        const removable = i >= FIRST_REMOVABLE && i <= LAST_REMOVABLE;

        if (!removable) {
          return (
            <span key={i} className="inline-block">
              {char}
            </span>
          );
        }

        // Backspace direction when removing (rightmost first),
        // typewriter direction when adding back (leftmost first).
        const delay = compact
          ? (LAST_REMOVABLE - i) * STAGGER_MS
          : (i - FIRST_REMOVABLE) * STAGGER_MS;

        return (
          <span
            key={i}
            className={`inline-block overflow-hidden transition-all duration-200 ease-in-out motion-reduce:transition-none ${
              compact ? "max-w-0 opacity-0" : "max-w-[1.5em] opacity-100"
            }`}
            style={{ transitionDelay: `${delay}ms` }}
            aria-hidden={compact ? "true" : undefined}
          >
            {char}
          </span>
        );
      })}
      <span className="flex items-center justify-center rounded-xs bg-black px-1 text-white transition-colors group-hover:bg-amber-500 group-hover:text-black dark:bg-white dark:text-black dark:group-hover:bg-amber-400">
        DEV
      </span>
    </>
  );
}

export default function HeaderIcon() {
  const compact = useIsCompact();

  return (
    <a
      href="/"
      className="group flex cursor-pointer items-center justify-center font-mono text-xl select-none"
    >
      <Wordmark compact={compact} />
    </a>
  );
}
