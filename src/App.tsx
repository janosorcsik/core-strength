import { useEffect, useRef, useState } from "react";

import ExerciseView from "./components/ExerciseView.tsx";
import Icon from "./components/Icon.tsx";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  EXERCISES,
  type Exercise,
} from "./data/exercises.ts";

// The active exercise lives in the URL hash (#dead-bug) so it survives
// reloads, can be bookmarked, and works with the Back button.
function exerciseFromHash() {
  const id = window.location.hash.slice(1);
  return EXERCISES.find((e) => e.id === id) ?? EXERCISES[0];
}

// The exercise list is taller than the screen. Scroll the sidebar itself (not
// the page) when the active link is out of view.
function revealActiveLink(sidebar: HTMLElement | null) {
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

function Sidebar({
  activeId,
  onClose,
}: {
  activeId: string;
  onClose?: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-15 items-center justify-between bg-background px-3 lg:static">
        <p className="font-semibold text-foreground">Core Strength</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-3 grid size-11 place-items-center rounded-lg text-foreground-secondary focus-ring transition-colors duration-150 hover:bg-fill hover:text-foreground"
          >
            <Icon name="close" />
          </button>
        )}
      </header>

      <nav aria-label="Exercises" className="mt-3 flex flex-col gap-6">
        {CATEGORIES.map((cat) => (
          <section key={cat}>
            <h2 className="px-3 pb-1 text-xs text-foreground-subtle">
              {CATEGORY_LABEL[cat]}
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
                      className="flex min-h-11 items-center rounded-lg px-3 text-foreground-secondary focus-ring transition-colors duration-150 hover:text-foreground not-data-active:hover:bg-fill data-active:bg-fill-strong data-active:font-semibold data-active:text-foreground pointer-fine:min-h-9"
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

function Pager({
  exercise,
  dir,
}: {
  exercise: Exercise;
  dir: "prev" | "next";
}) {
  const next = dir === "next";
  return (
    <a
      href={`#${exercise.id}`}
      className={`flex min-h-11 items-center gap-1 rounded-lg border border-separator px-3 py-3 text-foreground focus-ring transition-colors duration-150 hover:bg-fill ${
        next ? "col-start-2 flex-row-reverse text-right" : ""
      }`}
    >
      <span className="text-foreground-subtle">
        <Icon name={next ? "chevron-right" : "chevron-left"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="sr-only">{next ? "Next: " : "Previous: "}</span>
        {exercise.name}
      </span>
    </a>
  );
}

export default function App() {
  const [active, setActive] = useState(exerciseFromHash);
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const index = EXERCISES.indexOf(active);
  const prev = EXERCISES[index - 1];
  const next = EXERCISES[index + 1];

  useEffect(() => {
    const onHashChange = () => {
      setActive(exerciseFromHash());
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
  // grows past it, otherwise the page behind it would stay inert.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // A native modal <dialog> handles Escape, focus trapping, making the page
  // inert, and returning focus to the menu button on close.
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (menuOpen && !drawer.open) {
      drawer.showModal();
      drawer
        .querySelector<HTMLElement>("[aria-current]")
        ?.focus({ preventScroll: true });
      revealActiveLink(drawer);
    } else if (!menuOpen && drawer.open) {
      drawer.close();
    }
  }, [menuOpen]);

  return (
    <div className="min-h-dvh lg:flex">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-fill focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-15 items-center gap-1 border-b border-separator bg-background px-gutter lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="-ml-3 grid size-11 place-items-center rounded-lg text-foreground-secondary focus-ring transition-colors duration-150 hover:bg-fill hover:text-foreground"
        >
          <Icon name="menu" />
        </button>
        <span className="font-semibold text-foreground">Core Strength</span>
      </header>

      <aside
        ref={sidebarRef}
        className="hidden border-r border-separator px-3 pt-9 pb-12 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-72 lg:shrink-0 lg:overflow-y-auto"
      >
        <Sidebar activeId={active.id} />
      </aside>

      {/* A click on the dialog itself is a click on the backdrop. Keyboard
          users close it with Escape, which <dialog> handles natively. */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        id="menu"
        ref={drawerRef}
        aria-label="Exercises"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-none scroll-pt-20 overflow-y-auto border-r border-separator bg-background text-foreground lg:hidden"
      >
        <div className="min-h-full px-3 pb-12">
          <Sidebar activeId={active.id} onClose={() => setMenuOpen(false)} />
        </div>
      </dialog>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-gutter py-12 outline-none"
      >
        <ExerciseView key={active.id} exercise={active} />
        <nav
          aria-label="Previous and next exercise"
          className="mt-12 grid max-w-prose grid-cols-2 gap-3"
        >
          {prev && <Pager exercise={prev} dir="prev" />}
          {next && <Pager exercise={next} dir="next" />}
        </nav>
      </main>
    </div>
  );
}
