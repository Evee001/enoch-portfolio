(() => {
  "use strict";

  const { projects, lab, contact } = window.SITE;
  const KIND_LABEL = Object.freeze({ web: "Web app", python: "Python", frontend: "Front-end" });
  const ROLE_INTERVAL_MS = 2600;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Small element builder so content is always set as text, never as HTML. */
  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (key === "text") node.textContent = value;
      else if (key === "class") node.className = value;
      else node.setAttribute(key, value);
    });
    children.filter(Boolean).forEach((child) => node.append(child));
    return node;
  }

  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  function linkButton(href, label, variant) {
    const a = el("a", {
      class: `btn btn-${variant}`,
      href,
      target: "_blank",
      rel: "noopener noreferrer",
    });
    a.append(document.createTextNode(label));
    a.insertAdjacentHTML("beforeend", ARROW); // static icon markup only
    return a;
  }

  function projectCard(project, index) {
    const number = String(index + 1).padStart(2, "0");
    const media = el("div", { class: "card-media" }, [
      el("img", { src: project.image, alt: `Screenshot of ${project.title}`, loading: "lazy", width: "1200", height: "750" }),
    ]);
    const links = el("div", { class: "card-links" }, [
      project.live ? linkButton(project.live, "Live site", "solid") : null,
      project.code ? linkButton(project.code, "Code", "ghost") : null,
    ]);
    const body = el("div", { class: "card-body" }, [
      el("div", { class: "card-meta" }, [
        el("span", { class: "card-num", text: number }),
        el("span", { class: "card-kind", text: KIND_LABEL[project.kind] || project.kind }),
      ]),
      el("h3", { text: project.title }),
      el("p", { text: project.blurb }),
      el("ul", { class: "tags", "aria-label": "Built with" }, project.stack.map((s) => el("li", { text: s }))),
      links,
    ]);
    return el("article", { class: "card reveal", "data-kind": project.kind }, [media, body]);
  }

  function renderProjects() {
    const grid = document.getElementById("projectGrid");
    const visible = projects.filter((p) => p.live || p.code);
    grid.replaceChildren(...visible.map(projectCard));
    document.getElementById("projectCount").textContent = String(visible.length).padStart(2, "0");

    const kinds = [...new Set(visible.map((p) => p.kind))];
    const filters = document.getElementById("filters");
    const buttons = ["all", ...kinds].map((kind) =>
      el("button", { type: "button", class: "chip", "data-filter": kind, "aria-pressed": String(kind === "all"), text: kind === "all" ? "All" : KIND_LABEL[kind] }),
    );
    filters.replaceChildren(...buttons);
    filters.hidden = kinds.length < 2;
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      const kind = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      grid.querySelectorAll(".card").forEach((card) => {
        card.hidden = kind !== "all" && card.dataset.kind !== kind;
      });
    });
  }

  function renderLab() {
    const section = document.getElementById("lab");
    const items = lab.filter((item) => item.code);
    if (!items.length) {
      section.hidden = true;
      return;
    }
    const list = document.getElementById("labList");
    list.replaceChildren(
      ...items.map((item) => {
        const a = el("a", { class: "lab-item reveal", href: item.code, target: "_blank", rel: "noopener noreferrer" }, [
          el("span", { class: "lab-title", text: item.title }),
          el("span", { class: "lab-blurb", text: item.blurb }),
          el("span", { class: "lab-stack", text: item.stack.join(" · ") }),
        ]);
        a.insertAdjacentHTML("beforeend", ARROW);
        return el("li", {}, [a]);
      }),
    );
  }

  function renderContact() {
    const list = document.getElementById("contactList");
    list.replaceChildren(
      ...contact
        .filter((c) => c.href)
        .map((c) => {
          const external = !c.href.startsWith("mailto:");
          const a = el("a", external ? { href: c.href, target: "_blank", rel: "noopener noreferrer" } : { href: c.href }, [
            el("span", { class: "contact-name", text: c.name }),
            el("span", { class: "contact-handle", text: c.handle }),
          ]);
          a.insertAdjacentHTML("beforeend", ARROW);
          return el("li", {}, [a]);
        }),
    );
  }

  function rotateRoles() {
    const target = document.getElementById("role");
    const roles = (target.dataset.roles || "").split("|").filter(Boolean);
    if (reduceMotion || roles.length < 2) return;
    let i = 0;
    setInterval(() => {
      target.classList.add("out");
      setTimeout(() => {
        i = (i + 1) % roles.length;
        target.textContent = roles[i];
        target.classList.remove("out");
      }, 350);
    }, ROLE_INTERVAL_MS);
  }

  function revealOnScroll() {
    const nodes = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
  }

  function headerOnScroll() {
    const header = document.querySelector(".site-header");
    const update = () => header.classList.toggle("scrolled", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  renderProjects();
  renderLab();
  renderContact();
  rotateRoles();
  revealOnScroll();
  headerOnScroll();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
