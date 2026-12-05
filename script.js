const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navMenu.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#project-dialog-title");
const dialogDescription = document.querySelector("#project-dialog-description");
const dialogStack = document.querySelector("#project-dialog-stack");
const dialogClose = document.querySelector(".dialog-close");
const dialogRequest = document.querySelector(".dialog-request");
let lastProjectTrigger;

const themeToggle = document.querySelector(".theme-toggle");
const themeMetaColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeToggle.title = `Switch to ${isDark ? "light" : "dark"} theme`;
  themeMetaColor.content = isDark ? "#171a18" : "#f5f4ef";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
}

setTheme(document.documentElement.dataset.theme);
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(/\s+/);
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

document.querySelectorAll(".view-details").forEach((button) => {
  button.addEventListener("click", () => {
    lastProjectTrigger = button;
    dialogTitle.textContent = button.dataset.title;
    dialogDescription.textContent = button.dataset.description;
    dialogStack.replaceChildren(...button.dataset.stack.split(",").map((item) => {
      const tag = document.createElement("span");
      tag.textContent = item.trim();
      return tag;
    }));
    dialogRequest.href = `mailto:hello@alexmorgan.design?subject=${encodeURIComponent(`Project inquiry: ${button.dataset.title}`)}`;
    projectDialog.showModal();
    dialogClose.focus();
  });
});

dialogClose.addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});
projectDialog.addEventListener("close", () => {
  if (lastProjectTrigger) {
    lastProjectTrigger.focus();
  }
});
