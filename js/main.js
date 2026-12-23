const projects = [
  {
    number: "01",
    title: "Personal Portfolio Website",
    description:
      "My personal portfolio for presenting my profile, skills, projects, and contact options.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/jerryesonyo/my-portfolio",
  },
];

const projectGrid = document.querySelector("#project-grid");

for (const project of projects) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-card__top";

  const terminal = document.createElement("div");
  terminal.className = "project-card__terminal";
  terminal.setAttribute("aria-hidden", "true");
  terminal.innerHTML = "<span></span><span></span><span></span>";

  const number = document.createElement("span");
  number.textContent = `${project.number} / PROJECT`;
  top.append(terminal, number);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-card__description";
  description.textContent = project.description;

  const stack = document.createElement("ul");
  stack.className = "project-card__stack";
  stack.setAttribute("aria-label", "Technologies used");

  for (const technology of project.technologies) {
    const item = document.createElement("li");
    item.textContent = technology;
    stack.append(item);
  }

  const button = document.createElement("a");
  button.className = "project-card__button";
  button.href = project.link;
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  button.innerHTML = 'View project <span aria-hidden="true"><i class="bi bi-arrow-up-right"></i></span>';

  card.append(top, title, description, stack, button);
  projectGrid.append(card);
}

const menuButton = document.querySelector(".menu-button");
const sidebar = document.querySelector(".sidebar");
const sidebarBackdrop = document.querySelector(".sidebar-backdrop");
const sidebarLinks = [...document.querySelectorAll(".sidebar-link")];

function setMenu(open) {
  menuButton.classList.toggle("is-open", open);
  sidebar.classList.toggle("is-open", open);
  sidebarBackdrop.classList.toggle("is-visible", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  menuButton.querySelector("i").className = open ? "bi bi-x-lg" : "bi bi-list";
  document.body.style.overflow = open ? "hidden" : "";
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

sidebarBackdrop.addEventListener("click", () => setMenu(false));

for (const link of sidebarLinks) {
  link.addEventListener("click", () => setMenu(false));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
      return;
    }

    for (const link of sidebarLinks) {
      link.classList.toggle("is-active", link.dataset.section === visible.target.id);
    }
  },
  { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
);

document.querySelectorAll(".dashboard-section").forEach((section) => {
  sectionObserver.observe(section);
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("is-visible");
  });
}
