// Lights up one section of the page and fades the rest.
// The address decides which: /#about, /#work or /#contact. globals.css does the styling.
// Returns a function that stops it.
export function watchSections(): () => void {
  const root = document.documentElement;
  const links = document.querySelectorAll<HTMLAnchorElement>("[data-nav]");
  // A case study belongs to a section too, so its nav button stays underlined.
  const home = document.querySelector<HTMLElement>("[data-parent]")?.dataset.parent;
  let rest: number | undefined;
  let timer = 0;

  const settle = (wait = 300) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (rest = window.scrollY), wait);
  };

  const show = (name?: string) => {
    window.clearTimeout(timer);
    if (name) root.dataset.active = name;
    else delete root.dataset.active;
    links.forEach((link) => {
      if (link.dataset.nav === (name ?? home)) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    if (!name) return;

    // Wait for the page to finish moving, and remember where it stopped.
    // A smooth scroll can start late on a busy device, so the first wait is longer.
    rest = undefined;
    settle(1200);
  };

  const clear = () => {
    if (!root.dataset.active) return;
    history.replaceState(history.state, "", location.pathname + location.search);
    show();
  };

  const readAddress = () => {
    const name = location.hash.slice(1);
    const exists = [...document.querySelectorAll<HTMLElement>("[data-section]")].some((t) => t.dataset.section === name);
    show(exists ? name : undefined);
  };

  // Scrolling on from the section brings everything back.
  const onScroll = () => {
    if (!root.dataset.active) return;
    if (rest === undefined) settle();
    else if (Math.abs(window.scrollY - rest) > 200) clear();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") clear();
  };
  const onClick = (event: MouseEvent) => {
    const target = event.target as Element;
    // Your name takes you back to the top with everything lit.
    if (target.closest("[data-home]") && document.querySelector("[data-section]")) {
      event.preventDefault();
      clear();
      window.scrollTo({ top: 0 });
    } else if (!target.closest("a, button, [data-section]")) {
      clear();
    }
  };

  readAddress();
  window.addEventListener("hashchange", readAddress);
  window.addEventListener("popstate", readAddress);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("keydown", onKey);
  document.addEventListener("click", onClick, true);
  return () => {
    window.clearTimeout(timer);
    delete root.dataset.active;
    window.removeEventListener("hashchange", readAddress);
    window.removeEventListener("popstate", readAddress);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("click", onClick, true);
  };
}
