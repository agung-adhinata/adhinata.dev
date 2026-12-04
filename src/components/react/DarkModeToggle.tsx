import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon, type IconName } from "@/components/react/atom/icon";
import { CONST_LC_DARK_MODE_KEY } from "@/constants/dark-mode";
import { useCallback, useSyncExternalStore } from "react";

type DarkModeToggleValue = "light" | "dark" | null; // null = system prefered

type ThemePreference = "system" | "light" | "dark";

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: IconName;
}[] = [
  { value: "system", label: "System", icon: "monitor" },
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
];

function useLocalStorageDarkMode() {
  const subs = useCallback(
    (callbacks: (this: Window, ev: StorageEvent) => void) => {
      window.addEventListener("storage", callbacks);
      return () => window.removeEventListener("storage", callbacks);
    },
    [],
  );
  const getServerSnapshot = () => null;
  const getSnaps = () => {
    const stored = localStorage.getItem(CONST_LC_DARK_MODE_KEY);
    return stored ? (stored as DarkModeToggleValue) : null; // null = system prefered
  };

  const data = useSyncExternalStore(subs, getSnaps, getServerSnapshot);

  const setData = (newData: DarkModeToggleValue) => {
    if (!newData) {
      localStorage.removeItem(CONST_LC_DARK_MODE_KEY);
      window.dispatchEvent(
        new StorageEvent("storage", { key: CONST_LC_DARK_MODE_KEY }),
      );
      return;
    }
    localStorage.setItem(CONST_LC_DARK_MODE_KEY, newData);
    window.dispatchEvent(
      new StorageEvent("storage", { key: CONST_LC_DARK_MODE_KEY }),
    );
  };

  return [data, setData] as const;
}

function toPreference(value: DarkModeToggleValue): ThemePreference {
  return value ?? "system";
}

function toDarkModeValue(preference: ThemePreference): DarkModeToggleValue {
  return preference === "system" ? null : preference;
}

export function DarkModeToggle() {
  const [darkMode, setDarkMode] = useLocalStorageDarkMode();

  const preference = toPreference(darkMode);
  const triggerIcon =
    THEME_OPTIONS.find((option) => option.value === preference)?.icon ??
    "monitor";

  const handlePreferenceChange = (value: unknown) => {
    setDarkMode(toDarkModeValue(value as ThemePreference));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Select theme"
        className="flex items-center justify-center rounded-xs p-2 transition-colors hover:bg-amber-500 hover:dark:bg-amber-400 hover:dark:text-neutral-900"
      >
        <Icon
          name="sun"
          size={24}
          className="block cursor-pointer select-none dark:hidden"
        />
        <Icon
          name="moon"
          size={24}
          className="hidden cursor-pointer select-none dark:block"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={preference}
          onValueChange={handlePreferenceChange}
        >
          {THEME_OPTIONS.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
            >
              <Icon name={option.icon} size={16} />
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
