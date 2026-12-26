import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Languages,
  ListChecks,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../common/UI";

const modes = [
  {
    name: "Interview",
    icon: Briefcase,
    question: "Tell me about yourself.",
    answers: [
      "I am looking for a job.",
      "I am a developer who enjoys solving problems.",
    ],
    tip: "Introduce your skills, a relevant achievement, and your career goal.",
  },
  {
    name: "English",
    icon: Languages,
    question: "Which sentence sounds more natural?",
    answers: ["I am agree with you.", "I agree with you."],
    tip: "Use “agree” as a verb on its own without “am”.",
  },
  {
    name: "Conversation",
    icon: MessageCircle,
    question: "How would you start a friendly conversation?",
    answers: ["What do you want?", "Hi! How has your day been?"],
    tip: "Open-ended questions help keep conversations warm and flowing.",
  },
  {
    name: "Custom practice",
    icon: ListChecks,
    question: "How would you explain a difficult project?",
    answers: [
      "It was very difficult.",
      "I would explain the challenge, action and result.",
    ],
    tip: "Structure your response around a concrete example with measurable impact.",
  },
];

export default function HeroSection({ serverReady, AuthCTA }) {
  const [mode, setMode] = useState(0);
  const [answer, setAnswer] = useState(null);
  const current = modes[mode];

  return (
    <section className="pf-hero mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left column */}
        <div>
          <span className="pf-eyebrow">
            <Sparkles size={14} /> YOUR AI PRACTICE PARTNER
          </span>

          <h1 className="pf-headline mt-4 sm:mt-5">
            Practice the interview <span>before the real one.</span>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-lg">
            Build confidence, improve your English, and prepare for your next
            opportunity with realistic AI conversations and instant feedback.
          </p>

          <div
            className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3"
            role="group"
            aria-label="Choose practice mode"
          >
            {modes.map(({ name, icon: Icon }, i) => (
              <button
                type="button"
                key={name}
                aria-pressed={mode === i}
                onClick={() => {
                  setMode(i);
                  setAnswer(null);
                }}
                className={"pf-mode " + (mode === i ? "pf-mode-active" : "")}
              >
                <Icon size={18} />
                <span className="truncate">{name}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            {serverReady ? (
              <>
                <AuthCTA />
                <Link to="/login">
                  <Button variant="secondary" size="lg" className="gap-2">
                    Login <ArrowRight size={16} />
                  </Button>
                </Link>
              </>
            ) : (
              <span
                role="status"
                className="text-sm font-medium text-slate-600 dark:text-slate-300"
              >
                Preparing AI services… You can try the interactive demo right now.
              </span>
            )}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span
              className={
                "h-2 w-2 rounded-full " +
                (serverReady ? "bg-primary" : "bg-amber-500")
              }
            />
            {serverReady ? "AI services online" : "Backend waking up"} · Demo works without login
          </p>
        </div>

        {/* Right column — interactive demo */}
        <div className="pf-stage">
          <div className="pf-orbit" aria-hidden="true" />
          <div
            className="pf-demo"
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                window.matchMedia("(max-width: 1023px)").matches ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ) {
                return;
              }
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--rx",
                `${(0.5 - (e.clientY - r.top) / r.height) * 4}deg`
              );
              e.currentTarget.style.setProperty(
                "--ry",
                `${((e.clientX - r.left) / r.width - 0.5) * 5.5}deg`
              );
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.setProperty("--rx", "0deg");
              e.currentTarget.style.setProperty("--ry", "0deg");
            }}
          >
            <div className="relative flex items-center justify-between gap-3">
              <span className="pf-demo-label">
                <span /> INTERACTIVE DEMO
              </span>
              <button
                type="button"
                aria-label="Reset demo"
                onClick={() => setAnswer(null)}
                className="pf-reset"
              >
                <RotateCcw size={16} />
              </button>
            </div>

            <div className="pf-bot" aria-hidden="true">
              <Bot size={40} strokeWidth={1.6} />
            </div>

            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-200/90">
                {current.name} practice
              </p>
              <h2 className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
                {current.question}
              </h2>
            </div>

            <p className="mt-5 text-xs font-medium text-white/65">
              Choose a sample response
            </p>

            <div className="mt-2.5 grid gap-2">
              {current.answers.map((a, i) => (
                <button
                  type="button"
                  key={a}
                  aria-pressed={answer === i}
                  onClick={() => setAnswer(i)}
                  className={
                    "pf-answer " + (answer === i ? "pf-answer-active" : "")
                  }
                >
                  <span>{a}</span>
                  <ArrowRight size={15} className="shrink-0" />
                </button>
              ))}
            </div>

            <div
              className={
                "pf-feedback " + (answer !== null ? "pf-feedback-active" : "")
              }
              aria-live="polite"
            >
              {answer === null ? (
                <>
                  <Sparkles size={17} />
                  <span>Try an answer above to reveal a practice tip.</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong className="font-semibold text-white">
                      {answer === 1
                        ? "Strong response! "
                        : "Try a stronger phrasing. "}
                    </strong>
                    {current.tip}
                  </span>
                </>
              )}
            </div>

            <p className="mt-3 text-[11px] text-white/55">
              Illustrative feedback · No AI request or data collection
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
