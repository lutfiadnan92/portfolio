import { portfolioApp } from "./portfolio.js";
import { headerView } from "./views/header.js";
import { homeView } from "./views/home.js";
import { projectsView } from "./views/projects.js";
import { experienceView } from "./views/experience.js";
import { skillsView } from "./views/skills.js";
import { contactView } from "./views/contact.js";

const siteRoot = new URL("../../", import.meta.url);
const routes = {
  home: {
    hash: "",
    view: homeView,
    title: "Adnan Lutfi | Software Engineer",
  },
  projects: {
    hash: "#/projects",
    view: projectsView,
    title: "Portofolio | Adnan Lutfi",
  },
  experience: {
    hash: "#/experience",
    view: experienceView,
    title: "Pengalaman | Adnan Lutfi",
  },
  skills: {
    hash: "#/skills",
    view: skillsView,
    title: "Keahlian | Adnan Lutfi",
  },
  contact: {
    hash: "#/contact",
    view: contactView,
    title: "Kontak | Adnan Lutfi",
  },
};
const routeEntries = Object.entries(routes);
const pageMain = document.querySelector("#page-content");
const headerMount = document.querySelector("#site-header");

function currentRoute() {
  const routeName = location.hash.replace(/^#\/?/, "");
  return routes[routeName] ? routeName : "home";
}

function updateHeader(routeName) {
  for (const link of headerMount.querySelectorAll("a[data-route]")) {
    const active = link.dataset.route === routeName;

    link.classList.toggle("text-indigo-600", active);
    link.classList.toggle("dark:text-indigo-400", active);
    link.classList.toggle("font-semibold", active);

    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function navigateTo(routeName, { push = false } = {}) {
  const route = routes[routeName];

  if (!route) return;

  let routeView = route.view;

  for (const [name, destination] of routeEntries) {
    routeView = routeView.replaceAll(`{{${name}}}`, destination.path);
  }

  const render = () => {
    pageMain.innerHTML = routeView;

    document.title = route.title;

    if (push) history.pushState({}, "", `${siteRoot.pathname}${route.hash}`);

    updateHeader(routeName);

    const header = headerMount.querySelector("header");

    if (header && window.Alpine) window.Alpine.$data(header).mobileMenu = false;

    window.scrollTo(0, 0);
  };

  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.startViewTransition(render);
  } else render();
}

let renderedHeader = headerView;

for (const [routeName, route] of routeEntries) {
  renderedHeader = renderedHeader.replaceAll(
    `{{${routeName}}}`,
    `${siteRoot.pathname}${route.hash}`,
  );
}

headerMount.innerHTML = renderedHeader;
navigateTo(currentRoute());

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");

  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.target ||
    link.hasAttribute("download")
  ) {
    return;
  }

  const destination = new URL(link.href, location.href);

  if (destination.origin !== location.origin) return;

  if (
    destination.pathname.replace(/\/$/, "") !==
    siteRoot.pathname.replace(/\/$/, "")
  )
    return;
  const target = routeEntries.find(
    ([, route]) => route.hash === destination.hash,
  );

  if (!target) return;

  event.preventDefault();

  if (target[0] !== currentRoute()) navigateTo(target[0], { push: true });
});

window.addEventListener("popstate", () => navigateTo(currentRoute()));
document.addEventListener("alpine:init", () =>
  window.Alpine.data("portfolioApp", portfolioApp),
);

const alpine = document.createElement("script");
alpine.src = "https://cdn.jsdelivr.net/npm/alpinejs@3.14.3/dist/cdn.min.js";
document.head.append(alpine);
