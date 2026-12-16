import { portfolioApp } from "./portfolio.js";

const siteRoot = new URL("../../", import.meta.url);
const headerPath = new URL("../../components/header.html", import.meta.url);
const routes = {
  home: new URL("index.html", siteRoot).href,
  projects: new URL("pages/projects.html", siteRoot).href,
  experience: new URL("pages/experience.html", siteRoot).href,
  skills: new URL("pages/skills.html", siteRoot).href,
  contact: new URL("pages/contact.html", siteRoot).href,
};

try {
  const response = await fetch(headerPath);

  if (!response.ok) {
    throw new Error(`Header request failed: ${response.status}`);
  }

  let header = await response.text();

  for (const [route, href] of Object.entries(routes)) {
    header = header.replaceAll(`{{${route}}}`, href);
  }

  const mount = document.querySelector("#site-header");
  mount.innerHTML = header;
  const activeRoute = location.pathname.endsWith("/projects.html")
    ? "projects"
    : location.pathname.endsWith("/experience.html")
      ? "experience"
      : location.pathname.endsWith("/skills.html")
        ? "skills"
        : location.pathname.endsWith("/contact.html")
          ? "contact"
          : "home";

  for (const link of mount.querySelectorAll("a[data-route]")) {
    if (link.dataset.route === activeRoute) {
      link.setAttribute("aria-current", "page");
      link.classList.add(
        "text-indigo-600",
        "dark:text-indigo-400",
        "font-semibold",
      );
    }
  }
} catch (error) {
  console.error("Could not load shared navigation.", error);
}

document.addEventListener("alpine:init", () => {
  window.Alpine.data("portfolioApp", portfolioApp);
});

const alpine = document.createElement("script");
alpine.src = "https://cdn.jsdelivr.net/npm/alpinejs@3.14.3/dist/cdn.min.js";
document.head.append(alpine);
