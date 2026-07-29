export const theme = {
  colors: {
    brand: {
      primaryOrange: "#F57C00",
      darkGray: "#212121",
      steelBlue: "#1E3A5F",
      white: "#FFFFFF",
    },
    status: {
      success: "#2E7D32",
      warning: "#F9A825",
      critical: "#D32F2F",
      information: "#1976D2",
      neutral: "#616161",
    },
    surface: {
      app: "#F4F6F8",
      content: "#FFFFFF",
      muted: "#ECEFF3",
      border: "#D3D9E0",
      sidebar: "#1E2D3D",
      sidebarSoft: "#2A3E54",
      text: "#212121",
      textMuted: "#5F6B7A",
    },
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
  },
  shadow: {
    soft: "0 8px 24px rgba(30, 58, 95, 0.08)",
    medium: "0 14px 34px rgba(30, 58, 95, 0.12)",
  },
  spacing: {
    page: "clamp(1.25rem, 2.5vw, 2.5rem)",
    section: "clamp(1rem, 2vw, 1.75rem)",
  },
} as const;

export type StatusTone = keyof typeof theme.colors.status;
