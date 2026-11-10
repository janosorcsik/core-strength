import { useEffect, useRef, useState } from "react";
import { EXERCISES, CATEGORY_META } from "./data/exercises.js";
import ExerciseView from "./components/ExerciseView.jsx";

/** @type {import("./data/exercises.js").Category[]} */
const CATEGORY_ORDER = [
  "core",
  "dumbbell",
  "posture",
  "lowerback",
  "mobility",
  "recovery",
];

// The active exercise lives in the URL hash (#dead-bug) so it survives
// reloads, can be bookmarked, and works with the Back button.
function idFromHash() {
  const id = window.location.hash.slice(1);
  return EXERCISES.some((e) => e.id === id) ? id : EXERCISES[0].id;
}

const DESKTOP_QUERY = "(min-width: 64rem)";

// The exercise list is taller than the screen. Scroll the sidebar itself (not
// the page) when the active link is out of view.
/** @param {HTMLElement | null} sidebar */
function revealActiveLink(sidebar) {
  const link = sidebar?.querySelector("[aria-current]");
  if (!sidebar || !link) return;
  const box = sidebar.getBoundingClientRect();
  const rect = link.getBoundingClientRect();
  // In the drawer the header stays pinned and covers the links under it.
  const header = sidebar.querySelector("header")?.getBoundingClientRect();
  const top = Math.max(box.top, header?.bottom ?? box.top);
  if (rect.top < top || rect.bottom > box.bottom) {
    sidebar.scrollTop += rect.top - box.top - (box.height - rect.height) / 2;
  }
}

/** @param {{ activeId: string, onClose?: () => void }} props */
function Sidebar({ activeId, onClose }) {
  return (
    <>
      <header
        className={
          onClose
            ? "sticky top-0 z-10 -mx-3 flex items-center justify-between gap-1 bg-background px-6 pt-5 pb-3"
            : "px-3"
        }
      >
        <div>
          <p className="text-sm font-semibold tracking-tight text-balance text-foreground">
            Core Strength
          </p>
          <p className="mt-1 text-sm text-foreground-subtle">
            Core training &amp; posture fixes
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-3 flex size-11 shrink-0 items-center justify-center rounded-lg text-foreground-secondary transition-colors duration-150 ease-out hover:bg-fill hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-4 fill-current"
              aria-hidden="true"
            >
              <path d="M3.28 2.22 8 6.94l4.72-4.72 1.06 1.06L9.06 8l4.72 4.72-1.06 1.06L8 9.06l-4.72 4.72-1.06-1.06L6.94 8 2.22 3.28l1.06-1.06Z" />
            </svg>
          </button>
        )}
      </header>

      <nav aria-label="Exercises" className="mt-5">
        {CATEGORY_ORDER.map((cat, ci) => (
          <section key={cat} className={ci > 0 ? "mt-10" : ""}>
            <h2 className="px-3 pb-2 text-sm text-foreground-subtle">
              {CATEGORY_META[cat].label}
            </h2>
            <ul>
              {EXERCISES.flatMap((e) => {
                if (e.category !== cat) return [];
                const isActive = e.id === activeId;
                return (
                  <li key={e.id}>
                    <a
                      href={`#${e.id}`}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      data-active={isActive || undefined}
                      className="flex min-h-11 w-full items-center rounded-lg px-3 text-base text-foreground-secondary transition-colors duration-150 ease-out hover:text-foreground not-data-active:hover:bg-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue data-active:bg-fill-strong data-active:font-medium data-active:text-foreground"
                    >
                      {e.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </nav>
    </>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState(idFromHash);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(/** @type {HTMLButtonElement | null} */ (null));
  const sidebarRef = useRef(/** @type {HTMLElement | null} */ (null));
  const drawerRef = useRef(/** @type {HTMLElement | null} */ (null));
  const index = EXERCISES.findIndex((e) => e.id === activeId);
  const active = EXERCISES[index];
  const prev = EXERCISES[index - 1];
  const next = EXERCISES[index + 1];

  useEffect(() => {
    const onHashChange = () => {
      setActiveId(idFromHash());
      // Move focus to the new content. Otherwise it stays on the link that
      // was followed, which can end up off-screen after the page scrolls up.
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${active.name} – Core Strength`;
    window.scrollTo(0, 0);
    revealActiveLink(sidebarRef.current);
  }, [active]);

  // The drawer only exists below the lg breakpoint; close it if the window
  // grows past it, otherwise the inert page behind it would stay locked.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    /** @type {HTMLElement | null | undefined} */
    const target =
      drawer?.querySelector("[aria-current]") ??
      drawer?.querySelector("button");
    target?.focus({ preventScroll: true });
    revealActiveLink(drawer);

    const root = document.documentElement;
    root.style.overflow = "hidden";

    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      menuButton?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <div className="min-h-dvh lg:flex">
      <a
        href="#main"
        inert={menuOpen}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-fill focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>
      <header
        inert={menuOpen}
        className="sticky top-0 z-30 flex items-center gap-2 border-b border-separator bg-background px-3 py-2 lg:hidden"
      >
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="flex size-11 items-center justify-center rounded-lg text-foreground-secondary transition-colors duration-150 ease-out hover:bg-fill hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 fill-current"
            aria-hidden="true"
          >
            <path d="M1 3h14v1.5H1V3Zm0 4.25h14v1.5H1v-1.5Zm0 4.25h14V13H1v-1.5Z" />
          </svg>
        </button>
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Core Strength
        </span>
      </header>

      <aside
        ref={sidebarRef}
        className="hidden border-r border-separator px-3 py-5 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-72 lg:shrink-0 lg:overflow-y-auto"
      >
        <Sidebar activeId={activeId} />
      </aside>

      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        inert={!menuOpen}
        // Visibility only transitions on the way out. On the way in it must
        // flip at once, or the drawer can't take focus when it opens.
        className={`fixed inset-y-0 left-0 z-50 w-72 scroll-pt-20 overflow-y-auto border-r border-separator bg-background px-3 pb-5 duration-300 lg:hidden ${
          menuOpen
            ? "translate-x-0 transition-transform"
            : "invisible -translate-x-full transition-all"
        }`}
      >
        <Sidebar activeId={activeId} onClose={() => setMenuOpen(false)} />
      </aside>

      <main
        id="main"
        tabIndex={-1}
        inert={menuOpen}
        className="mx-auto w-full max-w-3xl flex-1 px-(--page-px) py-12 outline-none [--page-px:--spacing(4)] lg:[--page-px:--spacing(10)]"
      >
        <ExerciseView key={active.id} exercise={active} />
        <nav
          aria-label="Previous and next exercise"
          className="mt-12 flex items-stretch justify-between gap-4"
        >
          {prev ? (
            <a
              href={`#${prev.id}`}
              className="flex min-h-11 flex-col rounded-lg px-3 py-2 hover:bg-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
            >
              <span className="text-sm text-foreground-subtle">Previous</span>
              <span className="text-base font-medium text-foreground">
                {prev.name}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a
              href={`#${next.id}`}
              className="flex min-h-11 flex-col rounded-lg px-3 py-2 text-right hover:bg-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
            >
              <span className="text-sm text-foreground-subtle">Next</span>
              <span className="text-base font-medium text-foreground">
                {next.name}
              </span>
            </a>
          )}
        </nav>
      </main>
    </div>
  );
}
