import { projects } from "./data/projects.js";
import { experiences } from "./data/experiences.js";
import { skillGroups } from "./data/skills.js";
import { themeFeature } from "./features/theme.js";
import { projectFeature, clipboardFeature } from "./features/projects.js";

const previewBase = new URL("../images/", import.meta.url);
projects[0].screenshot = new URL("motomesh.gif", previewBase).href;
projects[1].screenshot = new URL("kalkulator-zakat.png", previewBase).href;
projects[2].screenshot = new URL("absensi.gif", previewBase).href;

export function portfolioApp() {
  return {
    activePage: location.pathname.endsWith("/projects.html")
      ? "projects"
      : location.pathname.endsWith("/experience.html")
        ? "experience"
        : location.pathname.endsWith("/skills.html")
          ? "skills"
          : location.pathname.endsWith("/contact.html")
            ? "contact"
            : "home",
    darkMode: false,
    mobileMenu: false,
    expFilter: "all",
    selectedProject: null,
    toast: { show: false, message: "" },
    projects,
    experiences,
    skillGroups,
    get filteredExperiences() {
      return this.expFilter === "all"
        ? this.experiences
        : this.experiences.filter((exp) => exp.type === this.expFilter);
    },
    ...themeFeature(),
    ...projectFeature(),
    ...clipboardFeature(),
  };
}
