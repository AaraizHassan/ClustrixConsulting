// EDIT-HERE: Theme Configuration
// Basic brand colors and theme settings

export const themeConfig = {
  // Primary brand colors
  colors: {
    primary: "#3b82f6", // Electric Blue
    secondary: "#06b6d4", // Cyan
    accent: "#a855f7", // Purple
    success: "#10b981", // Green
    warning: "#f59e0b", // Amber
    error: "#ef4444", // Red
  },

  // Dark mode colors
  darkColors: {
    background: "#0f172a", // Dark Navy
    card: "#1e293b", // Slightly lighter
    border: "#334155", // Border color
    text: "#f1f5f9", // Light text
  },

  // Light mode colors
  lightColors: {
    background: "#f8fafc", // Off white
    card: "#ffffff", // Pure white
    border: "#e2e8f0", // Light border
    text: "#0f172a", // Dark text
  },

  // Theme notes
  notes: {
    darkMode: "Uses dark navy background with electric blue accents",
    glassmorphism:
      "Cards use semi-transparent backgrounds with backdrop blur",
    animations:
      "Smooth scroll animations, gradient shifts, and subtle glows",
    typography: "Clean, modern fonts with clear hierarchy",
  },
};

export type ThemeConfig = typeof themeConfig;
