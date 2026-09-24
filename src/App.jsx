import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { EXERCISES, CATEGORY_META } from "./data/exercises.js";
import ExerciseView from "./components/ExerciseView.jsx";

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
  const id = decodeURIComponent(window.location.hash.slice(1));
  return EXERCISES.some((e) => e.id === id) ? id : EXERCISES[0].id;
}

const DESKTOP_QUERY = "(min-width: 64rem)";

function Sidebar({ activeId, onSelect, pillId }) {
  return (
    <>
      <header className="px-3">
        <p className="font-display text-sm font-semibold tracking-tight text-balance text-foreground">
          Core Strength
        </p>
        <p className="mt-1 text-xs text-foreground-subtle">
          Core training &amp; posture fixes
        </p>
      </header>

      <nav className="mt-5">
        {CATEGORY_ORDER.map((cat, ci) => (
          <section key={cat} className={ci > 0 ? "mt-10" : ""}>
            <h2 className="px-3 pb-2 text-xs text-foreground-subtle">
              {CATEGORY_META[cat].label}
            </h2>
            <ul>
              {EXERCISES.flatMap((e) => {
                if (e.category !== cat) return [];
                const isActive = e.id === activeId;
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(e.id)}
                      aria-current={isActive ? "true" : undefined}
                      data-active={isActive || undefined}
                      className="relative w-full rounded-lg px-3 py-2 text-left text-sm text-foreground-muted transition-[color,background-color,scale] duration-150 ease-out hover:text-foreground not-data-active:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white data-active:font-medium data-active:text-foreground motion-safe:active:scale-96"
                    >
                      {isActive && (
                        <m.span
                          layoutId={pillId}
                          layoutDependency={activeId}
                          className="absolute inset-0 rounded-lg bg-white/10"
                          transition={{
                            type: "spring",
                            duration: 0.35,
                            bounce: 0,
                          }}
                        />
                      )}
                      <span className="relative">{e.name}</span>
                    </button>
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
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const active = EXERCISES.find((e) => e.id === activeId);

  const select = (id) => {
    if (id !== activeId) window.location.hash = id;
  };

  useEffect(() => {
    const onHashChange = () => setActiveId(idFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${active.name} – Core Strength`;
    window.scrollTo(0, 0);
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
    const target =
      drawer?.querySelector("[aria-current]") ??
      drawer?.querySelector("button");
    target?.focus({ preventScroll: true });

    const root = document.documentElement;
    root.style.overflow = "hidden";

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
      <header
        inert={menuOpen}
        className="sticky top-0 z-30 flex items-center gap-2 border-b border-white/10 bg-surface/90 px-3 py-2 backdrop-blur lg:hidden"
      >
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="flex size-10 items-center justify-center rounded-lg text-foreground-muted transition-[color,background-color,scale] duration-150 ease-out hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:active:scale-96"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 fill-current"
            aria-hidden="true"
          >
            <path d="M1 3h14v1.5H1V3Zm0 4.25h14v1.5H1v-1.5Zm0 4.25h14V13H1v-1.5Z" />
          </svg>
        </button>
        <span className="font-display text-sm font-semibold tracking-tight text-foreground">
          Core Strength
        </span>
      </header>

      <aside className="hidden scrollbar-thin border-r border-white/10 px-3 py-5 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-72 lg:shrink-0 lg:overflow-y-auto">
        <Sidebar activeId={activeId} onSelect={select} pillId="nav-active" />
      </aside>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <>
            <m.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <m.aside
              key="drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              className="fixed inset-y-0 left-0 z-50 w-72 scrollbar-thin overflow-y-auto border-r border-white/10 bg-surface/90 px-3 py-5 backdrop-blur lg:hidden"
              initial={{ transform: "translateX(-100%)" }}
              animate={{ transform: "translateX(0px)" }}
              exit={{ transform: "translateX(-100%)" }}
              transition={{ type: "spring", duration: 0.35, bounce: 0 }}
            >
              <Sidebar
                activeId={activeId}
                onSelect={(id) => {
                  select(id);
                  setMenuOpen(false);
                }}
                pillId="nav-active-drawer"
              />
            </m.aside>
          </>
        )}
      </AnimatePresence>

      <main
        inert={menuOpen}
        className="mx-auto w-full max-w-3xl flex-1 px-(--page-px) py-12 [--page-px:--spacing(4)] lg:[--page-px:--spacing(10)]"
      >
        <ExerciseView key={active.id} exercise={active} />
      </main>
    </div>
  );
}
