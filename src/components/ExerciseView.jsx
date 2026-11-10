import { useEffect, useRef, useState } from "react";
import {
  CATEGORY_META,
  EQUIPMENT_LABEL,
  MUSCLE_GLOSSARY,
} from "../data/exercises.js";

// Click-to-play facade: only the lightweight thumbnail loads when switching
// exercises — the YouTube iframe is created on demand, so navigation stays instant.
/** @param {{ videoId: string, title: string }} props */
function Video({ videoId, title }) {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef(/** @type {HTMLIFrameElement | null} */ (null));

  // The play button unmounts when clicked; hand focus to the player so
  // keyboard users aren't dropped back at the top of the page.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-fill">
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
          className="group relative block h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sys-blue"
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
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 inset-ring inset-ring-white/20">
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
        className="pointer-events-none absolute inset-0 rounded-xl inset-ring inset-ring-separator"
      />
    </div>
  );
}

/** @param {{ label: string, children: import("react").ReactNode }} props */
function Fact({ label, children }) {
  return (
    <div className="flex items-baseline">
      <dt className="w-24 shrink-0 py-3 leading-6 text-foreground-subtle sm:w-28">
        {label}
      </dt>
      <dd className="max-w-prose flex-1 py-3 leading-6 text-foreground-secondary">
        {children}
      </dd>
    </div>
  );
}

/** @param {{ children: import("react").ReactNode }} props */
function Heading({ children }) {
  return (
    <h2 className="mb-3 text-base font-semibold text-balance text-foreground">
      {children}
    </h2>
  );
}

/** @param {{ exercise: import("../data/exercises.js").Exercise }} props */
export default function ExerciseView({ exercise }) {
  const meta = [
    CATEGORY_META[exercise.category].label,
    ...exercise.equipment.map((e) => EQUIPMENT_LABEL[e]),
  ].join(" · ");

  return (
    <div className="flex flex-col gap-12">
      <section>
        <h1 className="text-2xl font-bold text-balance wrap-break-word text-foreground">
          {exercise.name}
        </h1>
        <p className="mt-2 text-base text-pretty text-foreground-secondary">
          {meta}
        </p>

        <p className="mt-5 max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
          {exercise.summary}
        </p>

        <dl className="-mx-(--page-px) mt-5 divide-y divide-separator border-y border-separator px-(--page-px) text-base lg:mx-0 lg:px-0">
          <Fact label="Guidance">{exercise.guidance}</Fact>
          {exercise.frequency && (
            <Fact label="Frequency">{exercise.frequency}</Fact>
          )}
          <Fact label="Breathing">{exercise.breathing}</Fact>
          <Fact label="Targets">
            <ul className="flex flex-col gap-2">
              {exercise.target.map((t) => (
                <li key={t}>
                  <span className="font-medium text-foreground">{t}</span>
                  {MUSCLE_GLOSSARY[t] && (
                    <span className="text-foreground-secondary">
                      {" – "}
                      {MUSCLE_GLOSSARY[t]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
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
          <div className="mt-3 flex justify-end">
            <a
              href={`https://www.youtube.com/watch?v=${exercise.video}`}
              target="_blank"
              rel="noreferrer"
              className="relative rounded-sm text-sm text-sys-blue underline decoration-sys-blue/40 underline-offset-2 before:absolute before:-inset-x-2 before:-inset-y-3 hover:decoration-sys-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue active:decoration-sys-blue"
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
            {exercise.safety}
          </p>
        </section>
      )}

      <section>
        <Heading>How to do it</Heading>
        <ol className="-mx-(--page-px) divide-y divide-separator border-y border-separator px-(--page-px) lg:mx-0 lg:px-0">
          {exercise.steps.map((step, i) => (
            <li key={step} className="flex py-3">
              <span
                aria-hidden
                className="w-12 shrink-0 text-base leading-7 text-foreground-secondary tabular-nums"
              >
                {i + 1}.
              </span>
              <p className="max-w-prose leading-7 text-pretty text-foreground-secondary">
                {step}
              </p>
            </li>
          ))}
        </ol>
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
                {tip}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {exercise.feelsLike && (
        <section>
          <Heading>Where you should feel it</Heading>
          <p className="max-w-prose text-base leading-7 text-pretty text-foreground-secondary">
            {exercise.feelsLike}
          </p>
        </section>
      )}

      {(exercise.regression || exercise.progression) && (
        <section>
          <Heading>Easier or harder</Heading>
          <dl className="-mx-(--page-px) divide-y divide-separator border-y border-separator px-(--page-px) text-base lg:mx-0 lg:px-0">
            {exercise.regression && (
              <Fact label="Easier">{exercise.regression}</Fact>
            )}
            {exercise.progression && (
              <Fact label="Harder">{exercise.progression}</Fact>
            )}
          </dl>
        </section>
      )}
    </div>
  );
}
