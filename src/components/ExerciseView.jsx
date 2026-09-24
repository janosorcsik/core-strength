import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import {
  CATEGORY_META,
  EQUIPMENT_LABEL,
  MUSCLE_GLOSSARY,
} from "../data/exercises.js";
import { sup } from "../lib/sup.jsx";

/** @type {import("framer-motion").Variants} */
const sectionVariants = {
  hidden: { opacity: 0, transform: "translateY(8px)" },
  show: (i) => ({
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: i * 0.06 },
  }),
};

function Section({ i, children, className = "" }) {
  return (
    <m.section
      custom={i}
      initial="hidden"
      animate="show"
      variants={sectionVariants}
      className={className}
    >
      {children}
    </m.section>
  );
}

function Item({ i, children, className = "" }) {
  return (
    <m.div
      custom={i}
      initial="hidden"
      animate="show"
      variants={sectionVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}

// Click-to-play facade: only the lightweight thumbnail loads when switching
// exercises — the YouTube iframe is created on demand, so navigation stays instant.
function Video({ videoId, title }) {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef(null);

  // The play button unmounts when clicked; hand focus to the player so
  // keyboard users aren't dropped back at the top of the page.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-surface-raised">
      {playing ? (
        <iframe
          ref={iframeRef}
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group relative block h-full w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
          <span className="absolute inset-0 bg-black/20 transition-colors duration-150 group-hover:bg-black/10" />
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 inset-ring inset-ring-white/15 backdrop-blur transition-transform duration-150 ease-out group-hover:scale-105 group-active:scale-96">
            <svg viewBox="0 0 16 16" className="ml-0.5 size-5 fill-white">
              <path d="M4 2.5v11l9-5.5-9-5.5z" />
            </svg>
          </span>
        </button>
      )}
      {/* Hairline over the media so the frame stays visible on any thumbnail. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl inset-ring inset-ring-white/10"
      />
    </div>
  );
}

export default function ExerciseView({ exercise }) {
  return (
    <div className="flex flex-col gap-10">
      <section>
        <Item i={0}>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-balance text-white">
              {exercise.name}
            </h1>
            {exercise.equipment.map((e) => (
              <span
                key={e}
                className="rounded-md bg-badge-blue px-2 py-0.5 text-xs text-badge-blue-text lowercase"
              >
                {EQUIPMENT_LABEL[e]}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-base text-pretty text-foreground-muted">
            {CATEGORY_META[exercise.category].label}
          </p>
        </Item>

        <Item i={0.7}>
          <dl className="-mx-(--page-px) mt-5 divide-y divide-white/10 border-y border-white/10 px-(--page-px) text-sm lg:mx-0 lg:px-0">
            <div className="flex items-baseline">
              <dt className="w-28 shrink-0 py-3 text-foreground-subtle lowercase">
                Guidance
              </dt>
              <dd className="flex-1 py-3 leading-6 text-foreground-secondary">
                {sup(exercise.guidance)}
              </dd>
            </div>
            {exercise.frequency && (
              <div className="flex items-baseline">
                <dt className="w-28 shrink-0 py-3 text-foreground-subtle lowercase">
                  Frequency
                </dt>
                <dd className="flex-1 py-3 leading-6 text-foreground-secondary">
                  {sup(exercise.frequency)}
                </dd>
              </div>
            )}
            <div className="flex items-baseline">
              <dt className="w-28 shrink-0 py-3 text-foreground-subtle lowercase">
                Breathing
              </dt>
              <dd className="flex-1 py-3 leading-6 text-foreground-secondary">
                {sup(exercise.breathing)}
              </dd>
            </div>
          </dl>
        </Item>

        <Item i={1.3}>
          <div className="mt-5 max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
            <p>{sup(exercise.summary)}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {exercise.target.map((t) => {
              const def = MUSCLE_GLOSSARY[t];
              return (
                <span
                  key={t}
                  title={def}
                  className={`rounded-md bg-badge-violet px-2 py-0.5 text-xs text-badge-violet-text lowercase ${
                    def
                      ? "cursor-help underline decoration-badge-violet-text/50 decoration-dotted underline-offset-2"
                      : ""
                  }`}
                >
                  {t}
                </span>
              );
            })}
          </div>
        </Item>
      </section>

      {exercise.video && (
        <Section i={2}>
          <h2 className="mb-3 text-xs text-foreground-subtle lowercase">
            Demonstration
          </h2>
          <Video
            key={exercise.video}
            videoId={exercise.video}
            title={`${exercise.name} demonstration`}
          />
          <div className="mt-2 flex justify-end">
            <a
              href={`https://www.youtube.com/watch?v=${exercise.video}`}
              target="_blank"
              rel="noreferrer"
              className="relative text-xs text-foreground underline decoration-white/30 underline-offset-2 transition-colors duration-150 before:absolute before:-inset-x-2 before:-inset-y-3 hover:decoration-white/60"
            >
              Watch on YouTube ↗
            </a>
          </div>
        </Section>
      )}

      <Section i={3}>
        <h2 className="mb-3 text-xs text-foreground-subtle lowercase">
          How to do it
        </h2>
        <div className="-mx-(--page-px) border-y border-white/10 px-(--page-px) lg:mx-0 lg:px-0">
          <table className="w-full text-base">
            <tbody className="divide-y divide-white/10">
              {exercise.steps.map((step, i) => (
                <tr key={step}>
                  <td className="w-12 py-3 align-baseline font-mono text-sm text-foreground-muted tabular-nums">
                    {i + 1}.
                  </td>
                  <td className="py-3 align-baseline leading-7 text-pretty text-foreground-secondary">
                    <div className="max-w-prose">{sup(step)}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section i={4}>
        <h2 className="mb-3 text-xs text-foreground-subtle lowercase">
          Form tips
        </h2>
        <ul className="flex flex-col gap-2.5">
          {exercise.tips.map((tip) => (
            <li key={tip} className="flex gap-2.5 text-base leading-7">
              <span className="flex h-lh shrink-0 items-center" aria-hidden>
                <span className="size-1.5 rounded-full bg-foreground-subtle" />
              </span>
              <p className="max-w-prose text-pretty text-foreground-secondary">
                {sup(tip)}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {exercise.feelsLike && (
        <Section i={5}>
          <h2 className="mb-3 text-xs text-foreground-subtle lowercase">
            Where you should feel it
          </h2>
          <p className="max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
            {sup(exercise.feelsLike)}
          </p>
        </Section>
      )}

      {(exercise.regression || exercise.progression) && (
        <Section i={6}>
          <h2 className="mb-3 text-xs text-foreground-subtle lowercase">
            Easier / harder
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {exercise.regression && (
              <div className="rounded-xl bg-callout-easier px-4 py-3">
                <p className="text-xs text-callout-easier-title lowercase">
                  Too hard?
                </p>
                <p className="mt-1.5 text-base leading-7 text-pretty text-callout-easier-text">
                  {sup(exercise.regression)}
                </p>
              </div>
            )}
            {exercise.progression && (
              <div className="rounded-xl bg-callout-harder px-4 py-3">
                <p className="text-xs text-callout-harder-title lowercase">
                  Too easy?
                </p>
                <p className="mt-1.5 text-base leading-7 text-pretty text-callout-harder-text">
                  {sup(exercise.progression)}
                </p>
              </div>
            )}
          </div>
        </Section>
      )}

      {exercise.safety && (
        <Section i={7}>
          <div className="flex gap-3 rounded-xl bg-callout-safety px-4 py-3">
            <span
              className="flex h-lh shrink-0 items-center text-xs"
              aria-hidden
            >
              <svg
                viewBox="0 0 16 16"
                className="size-4 fill-callout-safety-icon"
              >
                <path d="M8 1.5 15 14H1L8 1.5Zm-.75 5v4h1.5v-4h-1.5Zm0 5v1.5h1.5V11.5h-1.5Z" />
              </svg>
            </span>
            <div>
              <p className="text-xs text-callout-safety-title lowercase">
                Safety
              </p>
              <p className="mt-1 max-w-prose text-base leading-7 text-pretty text-callout-safety-text">
                {sup(exercise.safety)}
              </p>
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}
