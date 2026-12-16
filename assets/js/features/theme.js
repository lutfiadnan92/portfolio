export function themeFeature() {
  return {
    init() {
      const savedTheme = localStorage.getItem("theme");
      this.darkMode = savedTheme === "dark" ||
        (savedTheme === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", this.darkMode);
    },
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      localStorage.setItem("theme", this.darkMode ? "dark" : "light");
      document.documentElement.classList.toggle("dark", this.darkMode);
    },
  };
}
