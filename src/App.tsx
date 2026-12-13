import { useEffect, useState, type ComponentType } from "react";
import { Moon } from "lucide-react";
import { Button } from "./ui/button/Button";
import { Foundations } from "./screens/Foundations";
import { FacilitySearch } from "./screens/FacilitySearch";
import { MealPlanner } from "./screens/MealPlanner";
import { SettingsScreen } from "./screens/SettingsScreen";
import { FestivalScreen } from "./screens/FestivalScreen";
import * as styles from "./App.css";

const screens = {
  foundations: { label: "基礎", group: "system", Component: Foundations },
  search: { label: "施設検索", group: "example", Component: FacilitySearch },
  meals: { label: "献立", group: "example", Component: MealPlanner },
  settings: { label: "設定", group: "example", Component: SettingsScreen },
  festival: { label: "音楽祭", group: "example", Component: FestivalScreen },
} as const satisfies Record<string, { label: string; group: "system" | "example"; Component: ComponentType }>;

type ScreenId = keyof typeof screens;

const isScreenId = (value: string): value is ScreenId => Object.hasOwn(screens, value);

const screenFromHash = (): ScreenId => {
  const hash = window.location.hash.slice(1);
  return isScreenId(hash) ? hash : "foundations";
};

const initialDark = () => {
  const value = new URLSearchParams(window.location.search).get("theme");
  if (value === "dark" || value === "light") return value === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const writeQuery = (dark: boolean) => {
  const url = new URL(window.location.href);
  url.searchParams.set("theme", dark ? "dark" : "light");
  window.history.replaceState(null, "", url);
};

const useHashScreen = () => {
  const [screen, setScreen] = useState<ScreenId>(screenFromHash);

  useEffect(() => {
    // スキップリンクの#main-contentでも発火するため、画面IDのときだけ切り替える。
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (!isScreenId(hash)) return;
      setScreen(hash);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return screen;
};

export const App = () => {
  const screen = useHashScreen();
  const [dark, setDark] = useState(initialDark);
  const { Component } = screens[screen];

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    writeQuery(dark);
  }, [dark]);

  const navItems = Object.entries(screens).map(([id, { label, group }]) => ({ id, label, group }));

  return (
    <div className={styles.root}>
      <a className={styles.skipLink} href="#main-content">本文へ移動</a>
      <header className={styles.header}>
        <p className={styles.title}>デザインプレビュー</p>
        <div className={styles.controls}>
          <Button variant="ghost" size="sm" onClick={() => setDark((value) => !value)} aria-pressed={dark}>
            <Moon aria-hidden="true" />
            <span className={styles.visuallyHiddenOnMobile}>ダーク表示</span>
          </Button>
        </div>
      </header>

      <div className={styles.shell}>
        <nav className={styles.nav} aria-label="プレビュー画面">
          {navItems.map(({ id, label, group }, index) => (
            <a
              className={styles.navLink}
              data-group-start={index > 0 && navItems[index - 1].group !== group ? "" : undefined}
              href={`#${id}`}
              key={id}
              aria-current={screen === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <main className={styles.main} id="main-content" tabIndex={-1}>
          <Component />
        </main>
      </div>
    </div>
  );
};
