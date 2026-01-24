const commonColors = {
  primary: "#6366F1",
  danger: "#EF4444",
};

export const COLORS = {
  light: {
    ...commonColors,
    bg: "#FFFFFF",
    text: "#111827",
    card: "#F3F4F6",
    border: "#cbcbef",
  },

  dark: {
    ...commonColors,
    bg: "#0F172A",
    text: "#F9FAFB",
    card: "#1E293B",
    border: "#767676",
  },
};

export type ThemeKey = keyof typeof COLORS;
export type ThemeColors = (typeof COLORS)[ThemeKey];
