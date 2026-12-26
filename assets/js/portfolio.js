document.addEventListener("DOMContentLoaded", () => {
  // Envía los clics a GA4 y los deja disponibles en el dataLayer de GTM.
  if (typeof window.gtag === "function") {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("a, button, .project-card");
      if (!target) return;

      const text = (target.getAttribute("aria-label") || target.textContent || "")
        .replace(/\s+/g, " ").trim().slice(0, 100);
      const link = target.closest("a");
      const params = { item_name: text || "Elemento sin texto" };
      if (link && !/^(mailto:|tel:)/i.test(link.href)) params.link_url = link.href;
      window.gtag("event", "portfolio_click", params);
    });
  }

  const root = document.documentElement;
  const languageButtons = document.querySelectorAll(".language-btn");
  languageButtons.forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.language === "en") {
      const translatedUrl = new URL("https://translate.google.com/translate");
      translatedUrl.searchParams.set("sl", "es");
      translatedUrl.searchParams.set("tl", "en");
      translatedUrl.searchParams.set("u", window.location.href);
      window.open(translatedUrl.href, "_blank", "noopener,noreferrer");
    } else {
      window.location.reload();
    }
  }));
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  root.setAttribute("data-theme", savedTheme === "light" ? "light" : "dark");

  function updateThemeButton() {
    const isDark = root.getAttribute("data-theme") === "dark";
    themeToggle.innerHTML = `<svg class="ui-icon" aria-hidden="true"><use href="#${isDark ? "i-sun" : "i-moon"}" /></svg>`;
    themeToggle.setAttribute("aria-label", isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
  }

  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeButton();
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navMenu = document.getElementById("navMenu");

  const pagePanels = Array.from(document.querySelectorAll("main > section"));
  const pageLinks = Array.from(navLinks.querySelectorAll("a"));
  const pageProgress = document.getElementById("pageProgress");
  let activePageIndex = 0;
  pagePanels.forEach((page) => { page.tabIndex = -1; });

  function setSidebarExpanded(isExpanded, { focusFirstLink = false } = {}) {
    navMenu.classList.toggle("collapsed", !isExpanded);
    document.body.classList.toggle("sidebar-collapsed", !isExpanded);
    menuToggle.setAttribute("aria-expanded", String(isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Contraer menú" : "Expandir menú");
    if (focusFirstLink) pageLinks[0].focus();
  }
  function setActivePage(pageId, { updateUrl = true, focusPanel = false } = {}) {
    const nextIndex = pagePanels.findIndex((page) => page.id === pageId);
    if (nextIndex < 0) return;

    const direction = nextIndex >= activePageIndex ? "next" : "previous";
    const main = document.querySelector("main");
    main.dataset.pageDirection = direction;

    pagePanels.forEach((page, index) => {
      const isActive = index === nextIndex;
      page.classList.toggle("is-active", isActive);
      page.setAttribute("aria-hidden", String(!isActive));
      page.inert = !isActive;
    });

    pageLinks.forEach((link) => {
      if (link.hash === `#${pageId}`) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    activePageIndex = nextIndex;
    pageProgress.style.width = `${((nextIndex + 1) / pagePanels.length) * 100}%`;

    if (updateUrl && window.location.hash !== `#${pageId}`) {
      try {
        window.history.pushState(null, "", `#${pageId}`);
      } catch {
        window.location.hash = pageId;
      }
    }

    if (focusPanel) {
      pagePanels[nextIndex].scrollTop = 0;
      pagePanels[nextIndex].focus({ preventScroll: true });
    }
  }

  document.body.classList.add("page-navigation-enabled");
  const initialPageId = window.location.hash.slice(1);
  setActivePage(
    pagePanels.some((page) => page.id === initialPageId) ? initialPageId : pagePanels[0].id,
    { updateUrl: false }
  );

  setSidebarExpanded(true);

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setSidebarExpanded(!isExpanded, { focusFirstLink: !isExpanded });
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const requestedId = link.hash.slice(1) || pagePanels[0].id;
    if (!pagePanels.some((page) => page.id === requestedId)) return;

    event.preventDefault();
    const isSidebarLink = navMenu.contains(link);
    setActivePage(requestedId, { focusPanel: true });
    if (isSidebarLink) setSidebarExpanded(false);
  });

  window.addEventListener("popstate", () => {
    const pageId = window.location.hash.slice(1) || pagePanels[0].id;
    setActivePage(pageId, { updateUrl: false });
  });
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
        card.setAttribute("aria-hidden", String(!matches));
        card.tabIndex = matches ? 0 : -1;
      });
    });
  });

  const modal = document.getElementById("projectModal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalStack = document.getElementById("modalStack");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalScope = document.getElementById("modalScope");
  let modalOpener = null;
  let previousBodyOverflow = "";

  function openProjectModal(card) {
    modalOpener = card;
    modalStack.textContent = card.dataset.stack;
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalScope.replaceChildren(...card.dataset.scope.split("|").map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    }));
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.getElementById("closeModal").focus();
  }

  function closeProjectModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    if (modalOpener) modalOpener.focus();
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      openProjectModal(card);
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectModal(card);
      }
    });
  });

  document.getElementById("closeModal").addEventListener("click", closeProjectModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeProjectModal);

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  }

  document.getElementById("copyEmailBtn").addEventListener("click", async (event) => {
    try {
      await navigator.clipboard.writeText(event.currentTarget.dataset.email);
      showToast("Correo copiado al portapapeles.");
    } catch (error) {
      showToast("No fue posible copiar el correo. Usa el botón «Enviar email».");
    }
  });

  document.addEventListener("keydown", (event) => {
    const isEditing = event.target.closest("input, textarea, select, [contenteditable='true']");
    if (!isEditing && !modal.classList.contains("open") && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
      event.preventDefault();
      const offset = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (activePageIndex + offset + pagePanels.length) % pagePanels.length;
      setActivePage(pagePanels[nextIndex].id, { focusPanel: true });
      return;
    }
    if (event.key === "Escape") {
      if (modal.classList.contains("open")) closeProjectModal();
      if (menuToggle.getAttribute("aria-expanded") === "true") setSidebarExpanded(false);
    }

    if (event.key === "Tab" && modal.classList.contains("open")) {
      const focusableElements = modalDialog.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  });

  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("active"));
});
