// Hamburger drawer: open/close, Esc to close, focus return, background scroll lock.
(function () {
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("site-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  if (!toggle || !drawer || !backdrop) return;

  const focusables = () => drawer.querySelectorAll("a, button");

  function open() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    focusables()[0]?.focus();
  }

  function close() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
    document.body.style.overflow = "";
    toggle.focus();
  }

  toggle.addEventListener("click", open);
  document.querySelectorAll("[data-drawer-close]").forEach((el) =>
    el.addEventListener("click", () => drawer.classList.contains("is-open") && close())
  );

  document.addEventListener("keydown", (e) => {
    if (!drawer.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
