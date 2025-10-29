"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Scene = {
  id: string;
  title: string;
  summary: string;
  quote: string;
  time: string;
  lesson: string;
};

const scenes: Scene[] = [
  {
    id: "orientation",
    title: "Orientation: Welcome, Infant-in-Residence",
    summary:
      "Nine weeks old and already onboarding. The company nursery hums while HR tries to explain PTO accrual in baby-friendly terms.",
    quote:
      "“Goo? Gaa!” — which the interpreter insists is a request for a signing bonus of puréed pears.",
    time: "09:05 AM",
    lesson: "Set expectations early, even if they drool on the paperwork.",
  },
  {
    id: "incident",
    title: "The Incident with the CEO's Keyboard",
    summary:
      "A surprise nap strike ends with mashed banana in the mechanical switches. Productivity plummets, morale soars, IT cries quietly.",
    quote:
      "“The baby has logged into prod again.” — Slack alert in the chaos channel.",
    time: "11:42 AM",
    lesson:
      "Guardrails matter. So do chew-proof keycaps and banana-resistant policies.",
  },
  {
    id: "performance",
    title: "Performance Review: Rattle Metrics",
    summary:
      "Baby’s KPIs: giggles per stand-up, pacifiers shipped, and velocity on crawling sprints. All lagging by at least two milestones.",
    quote:
      "“Frankly, we expected more tummy time in Q2.” — exhausted engineering manager.",
    time: "02:17 PM",
    lesson: "Measure what matters. Maybe stop measuring the baby.",
  },
  {
    id: "decision",
    title: "The Baby Firing",
    summary:
      "HR lights a calm candle. The baby taps the resignation rattle. Everyone agrees amicably that daycare might be a better cultural fit.",
    quote:
      "“We’re going to have to let you go, little buddy.” — whispered with infinite tenderness.",
    time: "04:31 PM",
    lesson:
      "Endings can stay soft. Severance can be stuffed animals and an open invitation to future snack breaks.",
  },
];

const reflections = [
  {
    label: "Snacks Consumed",
    unit: "pouches",
    points: [1, 4, 6, 3],
    color: "from-orange-300/80 via-orange-200/40 to-transparent",
  },
  {
    label: "Cuteness Leverage",
    unit: "bps",
    points: [90, 94, 112, 98],
    color: "from-pink-300/80 via-fuchsia-200/40 to-transparent",
  },
  {
    label: "Chaos Index",
    unit: "%",
    points: [12, 47, 81, 65],
    color: "from-sky-300/80 via-cyan-200/30 to-transparent",
  },
];

function sparklesPattern(id: string) {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" id="${id}">
      <g fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1">
        <path d="M98 8L102 42" />
        <path d="M8 98L42 102" />
        <path d="M158 98L192 102" />
        <path d="M98 158L102 192" />
        <circle cx="100" cy="100" r="3" fill="rgba(255,255,255,0.35)" />
      </g>
    </svg>
  `.replaceAll("#", "%23");
}

function StatsPanel({
  metric,
  index,
  activeIndex,
}: {
  metric: (typeof reflections)[number];
  index: number;
  activeIndex: number;
}) {
  const value = useMemo(() => metric.points[activeIndex], [metric, activeIndex]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,${sparklesPattern(
              metric.label + index,
            )}")`,
            backgroundSize: "200px 200px",
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${metric.color}`}
        />
      </div>
      <div className="relative space-y-3">
        <h3 className="text-sm uppercase tracking-[0.25em] text-white/70">
          {metric.label}
        </h3>
        <p className="text-4xl font-semibold tracking-tight text-white">
          {value}
          <span className="ml-2 text-base font-normal text-white/60">
            {metric.unit}
          </span>
        </p>
        <p className="text-sm text-white/70">
          Scene {activeIndex + 1} of {scenes.length}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScene = scenes[activeIndex];

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 py-16 md:px-12 lg:px-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(238,174,202,0.12)_0%,_rgba(148,187,233,0)_55%)]" />
        <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-[140px]" />
        <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-[160px]" />
      </div>

      <section className="relative grid gap-12 rounded-3xl border border-white/10 bg-white/10 p-10 backdrop-blur-2xl md:grid-cols-[1.2fr_1fr] md:p-14 lg:gap-16">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
            HR Case File
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Baby Firing
          </h1>
          <p className="text-lg leading-relaxed text-white/80 sm:text-xl">
            A gentle narrative about startup burnout, office naps, and one brave
            HR team learning that sometimes you have to release the baby back
            into the wild (daycare).
          </p>
          <div className="flex flex-wrap gap-3">
            {["soft skills", "policy", "pacifiers", "resilience"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm capitalize text-white/70"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/20 via-white/5 to-transparent p-8">
          <div className="absolute inset-0 bg-[length:180px_180px] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.18)_1px,_transparent_1.5px)] opacity-50" />
          <div className="relative space-y-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-white/80">
              Episode Overview
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              This miniature dossier chronicles the rise and gentle release of
              Baby Max, our first ever Infant-in-Residence. Use the slider
              below to relive each HR milestone, analyze snack metrics, and
              reflect on the soft power of swaddled leadership.
            </p>
            <div className="flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/5 p-5 text-sm text-white/70">
              <div className="flex items-center justify-between font-semibold text-white">
                <span>Baby Max</span>
                <span>Probationary period: 1 day</span>
              </div>
              <ul className="space-y-1">
                <li>• Badge access revoked at nap time.</li>
                <li>• Severance package: 3 plush giraffes.</li>
                <li>• Garden leave spent in actual garden.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-12 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-12">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Scene Selector
            </h2>
            <p className="max-w-2xl text-base text-white/70">
              Slide through the day to watch how a single baby taught an entire
              office about boundaries, bananas, and letting go with grace.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm uppercase tracking-[0.35em] text-white/50">
              {activeScene.time}
            </span>
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20 bg-white/10">
              <div className="absolute inset-0 animate-spin-slower bg-[conic-gradient(from_0deg,_rgba(255,255,255,0.9)_0deg,_transparent_160deg)]" />
              <div className="absolute inset-[6px] rounded-full bg-white/30 backdrop-blur-md" />
            </div>
          </div>
        </header>

        <input
          aria-label="Scene timeline"
          type="range"
          min={0}
          max={scenes.length - 1}
          value={activeIndex}
          onChange={(event) => setActiveIndex(Number(event.target.value))}
          className="w-full accent-fuchsia-300"
        />

        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeScene.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-6 rounded-3xl border border-white/10 bg-white/10 p-8 shadow-[0_25px_60px_rgba(12,0,40,0.35)]"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                <span>
                  Scene {activeIndex + 1}/{scenes.length}
                </span>
                <span>{activeScene.time}</span>
              </div>
              <h3 className="text-3xl font-semibold text-white">
                {activeScene.title}
              </h3>
              <p className="text-base leading-relaxed text-white/80">
                {activeScene.summary}
              </p>
              <blockquote className="rounded-3xl border border-white/10 bg-black/30 p-6 text-sm italic text-white/70">
                {activeScene.quote}
              </blockquote>
              <p className="rounded-full border border-white/10 bg-white/15 px-4 py-2 text-sm text-white/80">
                {activeScene.lesson}
              </p>
            </motion.article>
          </AnimatePresence>

          <div className="grid gap-4">
            {reflections.map((metric, index) => (
              <StatsPanel
                key={metric.label}
                metric={metric}
                index={index}
                activeIndex={activeIndex}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:grid-cols-[1.1fr_1fr] md:p-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            HR Debrief Audio Log
          </h2>
          <p className="text-base text-white/70">
            Spoiler: the baby handled it better than most grownups. Listen to
            the final voice memo if you need reassurance that the vibes stayed
            gentle.
          </p>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black/40 p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.25),_transparent_60%)]" />
            <div className="relative flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.4em] text-white/50">
                Memo 04 · The Goodbye
              </span>
              <p className="text-lg text-white/80">
                “Whenever you’re ready to come back, we’ll still have nap time
                on the calendar.”
              </p>
              <audio controls className="w-full max-w-md rounded-full">
                <source src="https://freesound.org/data/previews/522/522964_11661367-lq.mp3" />
                Your browser does not support the audio element.
              </audio>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-8 text-sm text-white/70">
          <div className="absolute inset-0 bg-[length:140px_140px] bg-[radial-gradient(circle,_rgba(255,255,255,0.12)_1px,_transparent_1.3px)] opacity-40" />
          <div className="relative space-y-4">
            <h3 className="text-base font-semibold uppercase tracking-[0.3em] text-white/70">
              Official Notice
            </h3>
            <p>
              Dear Max, <br />
              Thank you for sharing your contagious giggles and for championing a
              culture of spontaneous snack breaks. After thoughtful
              consideration, we have mutually decided to conclude your
              engagement as Infant-in-Residence effective immediately.
            </p>
            <p>
              Your final deliverables — three crayon scribbles and one nap chart
              — have been archived. Please keep the company onesie. HR will
              remain available for re-onboarding once you master the power nap.
            </p>
            <p>With admiration, <br /> The Humans</p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-10 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_70%)]" />
        <div className="relative space-y-6">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            What did we learn?
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/70">
            Soft exits can feel like lullabies. Ending a role doesn’t mean
            ending warmth — especially when your soon-to-be-ex teammate is six
            weeks past their first smile. Lead with blankets. Close with grace.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-white/70">
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
              Debrief kindly
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
              Celebrate tiny wins
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
              Document the giggles
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
              Exit = invitation back
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
