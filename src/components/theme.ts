export const colors = {
  background: "#F7F1E8",
  surface: "#FFFDFC",
  surfaceMuted: "#F4E9DC",
  text: "#211A16",
  textMuted: "#6C625B",
  primary: "#C55A32",
  primarySoft: "#F2D5C7",
  border: "#E7D8CC",
  success: "#2E8B57",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const typography = {
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "700" as const,
  },
  heading: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "700" as const,
  },
  subheading: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500" as const,
  },
} as const;

export const radii = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const theme = {
  colors,
  spacing,
  typography,
  radii,
} as const;
