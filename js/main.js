// Success Digital Studio - site interactions
// Keep the image extensions exactly as used in the portfolio HTML:
// image 1 = your-image1.png, image 2 = your-image2.jpg, image 3 = your-image3.png.

(() => {
  const root = document.documentElement;

  // Theme toggle
  const themeToggle = document.getElementById("themeToggle");
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("theme") || "light";
  } catch (_) {}
  root.setAttribute("data-theme", savedTheme);

  if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
    themeToggle.addEventListener("click", () => {
      const nextTheme =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("theme", nextTheme);
      } catch (_) {}
      themeToggle.textContent = nextTheme === "dark" ? "☀️" : "🌙";
    });
  }

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Portfolio projects. These paths must match the img src values in index.html.
  const projects = [
    {
      title: "The Celebration Edit",
      category: "Brand & Design · Concept",
      description:
        "A coordinated invitation and RSVP concept for a modern event.",
      image: "your-image1.png",
      alt: "The Celebration Edit event invitation and RSVP design"
    },
    {
      title: "Studio North",
      category: "Web Design · Concept",
      description:
        "A clean portfolio concept for a creative independent business.",
      image: "your-image2.jpg",
      alt: "Studio North creative website design"
    },
    {
      title: "The Good Notes",
      category: "Digital Products · Concept",
      description:
        "A digital planning collection with daily pages, weekly layouts, notes and goal-setting templates.",
      image: "your-image3.png",
      alt: "The Good Notes digital planner and stationery concept"
    }
  ];

  const modal = document.getElementById("projectModal");
  const modalImage = document.getElementById("modalImage");
  const fallback = document.getElementById("imageFallback");
  const closeButton = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDescription = document.getElementById("modalDescription");

  function openProject(projectIndex) {
    const project = projects[projectIndex];

    if (
      !project ||
      !modal ||
      !modalImage ||
      !fallback ||
      !modalTitle ||
      !modalCategory ||
      !modalDescription
    ) {
      return;
    }

    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalDescription.textContent = project.description;

    // Reset the image state every time a project is opened.
    modalImage.hidden = false;
    fallback.hidden = true;
    modalImage.alt = project.alt;
    modalImage.onerror = () => {
      modalImage.hidden = true;
      fallback.hidden = false;
    };
    modalImage.onload = () => {
      modalImage.hidden = false;
      fallback.hidden = true;
    };
    modalImage.src = project.image;

    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  // Event delegation means clicks still work even if the button contains
  // nested image/text elements.
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".project-open");
    if (!button) return;

    event.preventDefault();
    const projectIndex = Number(button.getAttribute("data-project"));
    openProject(projectIndex);
  });

  function closeProjectModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal) closeProjectModal();
  });
})();
