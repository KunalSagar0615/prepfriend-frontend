import {
  ArrowRight,
  Brain,
  ChartLine,
  MessageSquareText,
  PlayCircle,
} from "lucide-react";
import { Card } from "../common/UI";

const steps = [
  {
    icon: Brain,
    title: "Choose Your Mode",
    description:
      "Select AI Friend, AI Interviewer, or AI English Coach based on your learning goals.",
  },
  {
    icon: PlayCircle,
    title: "Start Practicing",
    description:
      "Speak naturally with AI using realistic conversations, interview questions, and guided discussions.",
  },
  {
    icon: MessageSquareText,
    title: "Receive Feedback",
    description:
      "Get instant feedback on grammar, vocabulary, confidence, fluency, and communication skills.",
  },
  {
    icon: ChartLine,
    title: "Track Progress",
    description:
      "Monitor your growth through reports, activity tracking, streaks, and performance analytics.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="pf-section-kicker">How It Works</span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
          Improve Your English in 4 Simple Steps
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          PrepFriend makes speaking practice calm, structured, and effective.
          Start a conversation, get actionable feedback, and watch your confidence grow.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <Card
              key={step.title}
              className="group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-card-hover dark:hover:border-sky-700/70"
            >
              <div className="pointer-events-none absolute right-4 top-3 font-display text-5xl font-extrabold tabular-nums text-slate-200/75 dark:text-slate-800/90">
                0{index + 1}
              </div>

              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-primary transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 dark:bg-sky-900/50 dark:text-sky-300">
                  <Icon size={24} strokeWidth={2} />
                </div>

                <h3 className="mb-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Flow Line */}
      <div className="mt-10 hidden items-center justify-center gap-3 text-sm font-semibold text-primary dark:text-sky-300 lg:flex">
        <span>Choose Mode</span>
        <ArrowRight size={15} className="opacity-60" />
        <span>Practice</span>
        <ArrowRight size={15} className="opacity-60" />
        <span>Feedback</span>
        <ArrowRight size={15} className="opacity-60" />
        <span>Progress</span>
      </div>
    </section>
  );
}
