import { COLORS, ThemeKey } from "../constants/colors";
import { useThemeStore } from "../store/theme.store";

type BarStyle = "light-content" | "dark-content";

export default function useTheme() {
  const { theme, ...rest } = useThemeStore();

  return {
    colors: COLORS[theme as ThemeKey],
    theme,
    barStyle: (theme === "dark" ? "light-content" : "dark-content") as BarStyle,
    ...rest,
  };
}
