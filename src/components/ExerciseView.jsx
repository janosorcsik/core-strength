import { useEffect, useRef, useState } from "react";
import {
  CATEGORY_META,
  EQUIPMENT_LABEL,
  MUSCLE_GLOSSARY,
} from "../data/exercises.js";
import { sup } from "../lib/sup.jsx";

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
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 inset-ring inset-ring-white/15 backdrop-blur transition-transform duration-150 ease-out motion-safe:group-active:scale-96">
            <svg
              viewBox="0 0 16 16"
              className="ml-0.5 size-5 fill-white"
              aria-hidden="true"
            >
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

function Fact({ label, children }) {
  return (
    <div className="flex items-baseline">
      <dt className="w-28 shrink-0 py-3 text-foreground-subtle">{label}</dt>
      <dd className="max-w-prose flex-1 py-3 leading-6 text-foreground-secondary">
        {children}
      </dd>
    </div>
  );
}

function Heading({ children }) {
  return (
    <h2 className="mb-3 text-base font-semibold text-foreground">{children}</h2>
  );
}

export default function ExerciseView({ exercise }) {
  const meta = [
    CATEGORY_META[exercise.category].label,
    ...exercise.equipment.map((e) => EQUIPMENT_LABEL[e]),
  ].join(" · ");

  return (
    <div className="flex flex-col gap-10">
      <section>
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance wrap-break-word text-foreground">
          {exercise.name}
        </h1>
        <p className="mt-2 text-base text-pretty text-foreground-muted">
          {meta}
        </p>

        <p className="mt-5 max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
          {sup(exercise.summary)}
        </p>

        <dl className="-mx-(--page-px) mt-5 divide-y divide-white/10 border-y border-white/10 px-(--page-px) text-sm lg:mx-0 lg:px-0">
          <Fact label="Guidance">{sup(exercise.guidance)}</Fact>
          {exercise.frequency && (
            <Fact label="Frequency">{sup(exercise.frequency)}</Fact>
          )}
          <Fact label="Breathing">{sup(exercise.breathing)}</Fact>
          <Fact label="Targets">
            {exercise.target.map((t, i) => {
              const def = MUSCLE_GLOSSARY[t];
              return (
                <span key={t}>
                  {i > 0 && ", "}
                  {def ? (
                    <abbr
                      title={def}
                      className="cursor-help underline decoration-foreground-subtle decoration-dotted underline-offset-2"
                    >
                      {t}
                    </abbr>
                  ) : (
                    t
                  )}
                </span>
              );
            })}
          </Fact>
        </dl>
      </section>

      {exercise.video && (
        <section>
          <Heading>Demonstration</Heading>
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
              className="relative rounded-sm text-xs text-foreground underline decoration-white/30 underline-offset-2 before:absolute before:-inset-x-2 before:-inset-y-3 hover:decoration-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:decoration-white"
            >
              Watch on YouTube ↗
            </a>
          </div>
        </section>
      )}

      {exercise.safety && (
        <section>
          <Heading>Safety</Heading>
          <p className="max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
            {sup(exercise.safety)}
          </p>
        </section>
      )}

      <section>
        <Heading>How to do it</Heading>
        <div className="-mx-(--page-px) border-y border-white/10 px-(--page-px) lg:mx-0 lg:px-0">
          <table className="w-full text-base">
            <tbody className="divide-y divide-white/10">
              {exercise.steps.map((step, i) => (
                <tr key={step}>
                  <td className="w-12 py-3 align-baseline text-sm text-foreground-muted tabular-nums">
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
      </section>

      <section>
        <Heading>Form tips</Heading>
        <ul className="flex flex-col gap-3">
          {exercise.tips.map((tip) => (
            <li key={tip} className="flex gap-3 text-base leading-7">
              <span className="flex h-lh shrink-0 items-center" aria-hidden>
                <span className="size-1.5 rounded-full bg-foreground-subtle" />
              </span>
              <p className="max-w-prose text-pretty text-foreground-secondary">
                {sup(tip)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {exercise.feelsLike && (
        <section>
          <Heading>Where you should feel it</Heading>
          <p className="max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
            {sup(exercise.feelsLike)}
          </p>
        </section>
      )}

      {(exercise.regression || exercise.progression) && (
        <section>
          <Heading>Easier or harder</Heading>
          <dl className="-mx-(--page-px) divide-y divide-white/10 border-y border-white/10 px-(--page-px) text-sm lg:mx-0 lg:px-0">
            {exercise.regression && (
              <Fact label="Easier">{sup(exercise.regression)}</Fact>
            )}
            {exercise.progression && (
              <Fact label="Harder">{sup(exercise.progression)}</Fact>
            )}
          </dl>
        </section>
      )}
    </div>
  );
}
