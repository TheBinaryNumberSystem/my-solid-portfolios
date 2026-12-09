import { createSignal } from "solid-js";

export type ThemeMode = "light" | "dark";

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  return "light";
};

const applyThemeToDom = (mode: ThemeMode) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", mode === "dark");
};

const initialTheme = getInitialTheme();
applyThemeToDom(initialTheme);

const [theme, setThemeSignal] = createSignal<ThemeMode>(initialTheme);

export const setTheme = (mode: ThemeMode) => {
  setThemeSignal(mode);
  applyThemeToDom(mode);
  if (typeof window !== "undefined") {
    window.localStorage.setItem("theme", mode);
  }
};

export const toggleTheme = () => {
  setTheme(theme() === "dark" ? "light" : "dark");
};

export { theme };
