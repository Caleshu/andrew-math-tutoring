"use client";

import { InlineWidget } from "react-calendly";

// ─── CONFIGURATION ────────────────────────────────────────────────────────────
const CALENDLY_URL = "https://calendly.com/andrewcaleshu";
const CONTACT_EMAIL = "andrewcaleshu@gmail.com";
// ──────────────────────────────────────────────────────────────────────────────

const SUBJECTS = [
  { name: "SAT Math", note: "800-score preparation" },
  { name: "IB Mathematics AA & AI", note: "Standard and Higher Level" },
  { name: "Calculus I – III", note: "Limits through multivariable" },
  { name: "Differential Equations", note: "Introductory level" },
  { name: "Intro Physics – Mechanics", note: "Calculus-based" },
];

const STEPS = [
  {
    number: "01",
    title: "Pick a time",
    body: "Use the calendar to book an available slot instantly. No back-and-forth needed.",
  },
  {
    number: "02",
    title: "Join the session",
    body: "We meet 1-on-1 over Zoom or screen share at the time you chose.",
  },
  {
    number: "03",
    title: "Actually understand it",
    body: "We work through problems step-by-step until the concept clicks, not just until the answer appears.",
  },
];

function BookButton({
  size = "md",
  className = "",
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  const base =
    "inline-block rounded-lg font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";
  const sizes = size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base";
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes} bg-indigo-600 text-white hover:bg-indigo-700 ${className}`}
    >
      Book a Session
    </a>
  );
}

function EmailLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className={`text-slate-500 hover:text-slate-900 underline underline-offset-2 transition-colors ${className}`}
    >
      {CONTACT_EMAIL}
    </a>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* ── HERO ── */}
      <section className="flex flex-col items-center justify-center min-h-[92vh] px-6 pt-16 pb-20 text-center bg-white">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="inline-block rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-2">
            WPI Math Tutor · Available Now
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
            Math Tutoring for High School and Early College Students
          </h1>

          <p className="text-lg sm:text-xl text-slate-500 max-w-xl mx-auto leading-relaxed">
            SAT Math, IB Mathematics, Calculus, and WPI-level coursework —
            1-on-1, online, at your pace.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <BookButton size="lg" />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-block rounded-lg border border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors tracking-tight"
            >
              Contact via Email
            </a>
          </div>

          <p className="text-sm text-slate-400 pt-1">
            Prefer email? <EmailLink />
          </p>
        </div>
      </section>

      {/* ── CREDIBILITY ── */}
      <section className="bg-slate-50 border-y border-slate-100">
        <div className="max-w-2xl mx-auto px-6 py-16 text-center">
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Hello, my name is Andrew Caleshu. I’m currently a math major at Worcester Polytechnic Institute. During high school, I was an IB Higher Level Mathematics student who achieved a perfect 800 on the SAT Math section. I’ve taken and worked through the same frustrating algebra, geometry, trigonometry, precalculus, and calculus courses that many students struggle with. 
In sessions, I focus on making things click (PS: you're closer than you think). We go step-by-step, work through real problems, and make sure you leave understanding what’s going on—not just memorizing steps. 
I know these subjects deeply, and I know how to teach them. 
          </p>
        </div>
      </section>

      {/* ── SUBJECTS ── */}
      <section id="subjects" className="bg-white px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-10 text-center tracking-tight">
            Subjects I Teach
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUBJECTS.map((subject) => (
              <div
                key={subject.name}
                className="rounded-xl border border-slate-100 bg-slate-50 px-5 py-4 flex flex-col gap-1"
              >
                <span className="font-semibold text-slate-900 text-base">
                  {subject.name}
                </span>
                <span className="text-sm text-slate-500">{subject.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        className="bg-slate-50 border-y border-slate-100 px-6 py-20"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-12 text-center tracking-tight">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <span className="text-4xl font-bold text-indigo-100 leading-none select-none">
                  {step.number}
                </span>
                <h3 className="font-semibold text-slate-900 text-lg leading-snug">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKING ── */}
      <section id="book" className="bg-white px-6 py-24">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Schedule Your Session
          </h2>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Pick a time that works for you. Sessions are 1 hour, 1-on-1, and
            completely online.
          </p>

          <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
            <InlineWidget
              url={CALENDLY_URL}
              styles={{ height: "700px", minWidth: "320px" }}
            />
          </div>

          <p className="text-slate-400 text-sm pt-2">
            Not a great time to book? <EmailLink />
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-50 border-t border-slate-100 px-6 py-10">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
            <span className="font-medium text-slate-500">Andrew Caleshu</span>
            <span className="hidden sm:inline">·</span>
            <span>WPI Mathematics Tutor</span>
          </div>
          <EmailLink />
        </div>
      </footer>
    </main>
  );
}
