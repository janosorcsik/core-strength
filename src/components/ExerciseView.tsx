import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  CATEGORY_LABEL,
  EQUIPMENT_LABEL,
  MUSCLE_GLOSSARY,
  type Exercise,
} from "../data/exercises.ts";
import Icon from "./Icon.tsx";

// Click-to-play facade: only the lightweight thumbnail loads when switching
// exercises — the YouTube iframe is created on demand, so navigation stays instant.
function Video({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // The play button unmounts when clicked; hand focus to the player so
  // keyboard users aren't dropped back at the top of the page.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div className="aspect-video rounded-xl bg-fill">
      {playing ? (
        // The player is cross-origin, so allow-same-origin can't reach this
        // page; the sandbox still blocks top-level navigation and downloads.
        <iframe
          ref={iframeRef}
          className="size-full rounded-xl"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
          title={title}
          // oxlint-disable-next-line react/iframe-missing-sandbox
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group relative grid size-full cursor-pointer place-items-center rounded-xl focus-ring"
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            className="absolute inset-0 size-full rounded-xl object-cover"
          />
          <span className="relative grid size-14 place-items-center rounded-full bg-black/60 pl-0.5 text-white transition-colors duration-150 group-hover:bg-black/80">
            <Icon name="play" />
          </span>
        </button>
      )}
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col py-3 sm:flex-row">
      <dt className="shrink-0 text-foreground-subtle sm:w-28">{label}</dt>
      <dd className="flex-1 text-foreground-secondary">{children}</dd>
    </div>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 font-semibold text-foreground">{children}</h2>;
}

function ListItem({
  marker,
  children,
}: {
  marker: ReactNode;
  children: string;
}) {
  return (
    <li className="flex">
      <span
        aria-hidden
        className="flex h-6 w-8 shrink-0 items-center text-foreground-subtle tabular-nums"
      >
        {marker}
      </span>
      <p className="text-foreground-secondary">{children}</p>
    </li>
  );
}

export default function ExerciseView({ exercise }: { exercise: Exercise }) {
  const meta = [
    CATEGORY_LABEL[exercise.category],
    ...exercise.equipment.map((e) => EQUIPMENT_LABEL[e]),
  ].join(" · ");

  return (
    <article className="flex max-w-prose flex-col gap-12">
      <header>
        <h1 className="text-title font-semibold wrap-break-word text-foreground">
          {exercise.name}
        </h1>
        <p className="mt-1 text-sm text-foreground-subtle">{meta}</p>
        <p className="mt-6 text-foreground-secondary">{exercise.summary}</p>

        <div role="note" className="mt-6 flex gap-3 rounded-lg bg-fill p-4">
          <span className="text-sys-orange">
            <Icon name="warning" />
          </span>
          <p className="text-foreground-secondary">
            <strong className="font-semibold text-foreground">Safety. </strong>
            {exercise.safety}
          </p>
        </div>

        <dl className="mt-6 divide-y divide-separator border-y border-separator">
          <Fact label="Guidance">{exercise.guidance}</Fact>
          <Fact label="Frequency">{exercise.frequency}</Fact>
          <Fact label="Breathing">{exercise.breathing}</Fact>
        </dl>
      </header>

      <section>
        <Heading>Demonstration</Heading>
        <Video
          key={exercise.video}
          videoId={exercise.video}
          title={`${exercise.name} demonstration`}
        />
        <a
          href={`https://www.youtube.com/watch?v=${exercise.video}`}
          target="_blank"
          rel="noreferrer"
          className="mt-3 -ml-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm text-sys-blue focus-ring hover:bg-fill"
        >
          Watch on YouTube
          <Icon name="external" />
        </a>
      </section>

      <section>
        <Heading>How to do it</Heading>
        <ol className="flex flex-col gap-3">
          {exercise.steps.map((step, i) => (
            <ListItem key={step} marker={`${i + 1}.`}>
              {step}
            </ListItem>
          ))}
        </ol>
      </section>

      <section>
        <Heading>Form tips</Heading>
        <ul className="flex flex-col gap-3">
          {exercise.tips.map((tip) => (
            <ListItem
              key={tip}
              marker={<span className="size-1.5 rounded-full bg-current" />}
            >
              {tip}
            </ListItem>
          ))}
        </ul>
      </section>

      <section>
        <Heading>Where you should feel it</Heading>
        <p className="text-foreground-secondary">{exercise.feelsLike}</p>
        <dl className="mt-6 flex flex-col gap-3">
          {exercise.target.map((t) => (
            <div key={t}>
              <dt className="text-foreground">{t}</dt>
              {MUSCLE_GLOSSARY[t] && (
                <dd className="text-sm text-foreground-subtle">
                  {MUSCLE_GLOSSARY[t]}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </section>

      <section>
        <Heading>Easier or harder</Heading>
        <dl className="divide-y divide-separator border-y border-separator">
          <Fact label="Easier">{exercise.regression}</Fact>
          <Fact label="Harder">{exercise.progression}</Fact>
        </dl>
      </section>
    </article>
  );
}
