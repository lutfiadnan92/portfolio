import { portfolioApp } from "./portfolio.js";

document.addEventListener("alpine:init", () => {
  window.Alpine.data("portfolioApp", portfolioApp);
});

const alpine = document.createElement("script");
alpine.src = "https://cdn.jsdelivr.net/npm/alpinejs@3.14.3/dist/cdn.min.js";
document.head.append(alpine);
