export const THEME_STORAGE_KEY = "wesley-portfolio-theme";

// Applied in the document head so a saved theme is restored before first paint.
export const themeInitialization = `
  try {
    document.documentElement.dataset.theme =
      localStorage.getItem("${THEME_STORAGE_KEY}") === "dark" ? "dark" : "light";
  } catch {
    document.documentElement.dataset.theme = "light";
  }
`;
