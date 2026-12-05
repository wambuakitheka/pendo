"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-border bg-background px-2.5">
      {mounted && theme === "dark" ? (
        <Moon className="size-4 text-muted-foreground" />
      ) : mounted && theme === "light" ? (
        <Sun className="size-4 text-muted-foreground" />
      ) : (
        <Monitor className="size-4 text-muted-foreground" />
      )}

      <label htmlFor="pendo-theme" className="sr-only">
        Colour theme
      </label>

      <select
        id="pendo-theme"
        aria-label="Colour theme"
        value={mounted ? theme ?? "system" : "system"}
        onChange={(event) => setTheme(event.target.value)}
        disabled={!mounted}
        className="cursor-pointer bg-transparent text-xs font-medium text-foreground outline-none disabled:opacity-60"
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  );
}
