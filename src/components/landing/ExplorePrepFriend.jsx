"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Brain,
  ChartLine,
  Clock3,
  Flame,
  GraduationCap,
  MessageCircle,
  Mic,
  PenLine,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { Card } from "../common/UI";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isMobile;
};

/*
 * Desktop uses gentle clamped scroll convergence; mobile uses calm
 * vertical fade-rise so touch scrolling never throws cards sideways.
 */
const ConvergeCard = ({
  index,
  total,
  scrollYProgress,
  isMobile,
  shouldReduceMotion,
  children,
}) => {
  const centerIndex = (total - 1) / 2;
  const distanceFromCenter = Math.max(-1.5, Math.min(1.5, index - centerIndex));

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [distanceFromCenter * 28, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [Math.abs(distanceFromCenter) * 18 + 14, 0]
  );

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [0.15, 1]);

  if (shouldReduceMotion) {
    return <div className="h-full">{children}</div>;
  }

  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.48,
          delay: Math.min(index * 0.04, 0.16),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div style={{ x, y, scale, opacity }} className="h-full">
      {children}
    </motion.div>
  );
};

const TREND_DATA = [
  { day: "Mon", value: 38 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 46 },
  { day: "Thu", value: 70 },
  { day: "Fri", value: 64 },
  { day: "Sat", value: 84 },
  { day: "Sun", value: 94 },
];

export default function ExplorePrepFriend() {
  const [activeTab, setActiveTab] = useState("modes");
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotion();
  const contentRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["start end", "start 0.45"],
  });

  const tabs = [
    { id: "modes", label: "AI Modes" },
    { id: "features", label: "Features" },
    { id: "analytics", label: "Analytics" },
  ];

  const modes = [
    {
      icon: Bot,
      title: "AI Friend",
      desc: "Practice natural daily conversations with AI and build confidence communicating in English.",
    },
    {
      icon: Mic,
      title: "AI Interviewer",
      desc: "Prepare for technical and HR interviews with realistic questions and AI-powered practice.",
    },
    {
      icon: GraduationCap,
      title: "AI English Coach",
      desc: "Improve grammar, vocabulary, fluency, pronunciation, and overall English communication skills.",
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: "AI Feedback",
      desc: "Actionable tips on tone, clarity, and structure after every session.",
    },
    {
      icon: Brain,
      title: "Interview Preparation",
      desc: "Realistic HR and technical question flows tailored to your role.",
    },
    {
      icon: MessageCircle,
      title: "Daily AI Communication",
      desc: "Build fluency naturally through casual and goal-driven chats.",
    },
    {
      icon: PenLine,
      title: "Practice Your Own Questions",
      desc: "Import custom prompts and rehearse the exact answers you need.",
    },
    {
      icon: Mic,
      title: "Voice & Text Modes",
      desc: "Switch between speaking aloud and typing whenever it suits you.",
    },
    {
      icon: Bot,
      title: "Tongue Twister Drills",
      desc: "Sharpen pronunciation, speaking clarity, and pacing with guided drills.",
    },
    {
      icon: ChartLine,
      title: "Progress Analytics",
      desc: "Spot streaks, trends, and areas for improvement at a glance.",
    },
    {
      icon: Trophy,
      title: "Personalized Learning",
      desc: "Adaptive difficulty levels that grow with your speaking skill.",
    },
    {
      icon: Clock3,
      title: "Practice Anytime",
      desc: "Short 5-minute sessions available whenever you are ready.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Section Introduction */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="pf-section-kicker">Explore PrepFriend</span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
          Everything You Need to Learn, Practice & Prepare
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          Prepare for interviews, improve your English, practice daily
          communication, and rehearse your own questions through realistic AI
          conversations.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex justify-center sm:mt-12">
        <div className="inline-flex max-w-full gap-1 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-soft dark:border-slate-800 dark:bg-slate-900/90">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 sm:px-5 ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={contentRef} className="overflow-x-clip">
        {/* AI MODES */}
        {activeTab === "modes" && (
          <div className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-3">
            {modes.map((item, index) => {
              const Icon = item.icon;

              return (
                <ConvergeCard
                  key={item.title}
                  index={index}
                  total={modes.length}
                  scrollYProgress={scrollYProgress}
                  isMobile={isMobile}
                  shouldReduceMotion={shouldReduceMotion}
                >
                  <Card className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-card-hover dark:hover:border-sky-700/70">
                    <div className="mb-5 inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-sky-100 p-3.5 text-primary dark:bg-sky-900/50 dark:text-sky-300">
                      <Icon size={26} />
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </Card>
                </ConvergeCard>
              );
            })}
          </div>
        )}

        {/* FEATURES */}
        {activeTab === "features" && (
          <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <ConvergeCard
                  key={item.title}
                  index={index}
                  total={features.length}
                  scrollYProgress={scrollYProgress}
                  isMobile={isMobile}
                  shouldReduceMotion={shouldReduceMotion}
                >
                  <Card className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-card-hover dark:hover:border-sky-700/70">
                    <div className="mb-4 inline-flex rounded-2xl bg-sky-100 p-3.5 text-primary dark:bg-sky-900/50 dark:text-sky-300">
                      <Icon size={24} />
                    </div>

                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </Card>
                </ConvergeCard>
              );
            })}
          </div>
        )}

        {/* ANALYTICS */}
        {activeTab === "analytics" && (
          <div className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-2">
            <ConvergeCard
              index={0}
              total={2}
              scrollYProgress={scrollYProgress}
              isMobile={isMobile}
              shouldReduceMotion={shouldReduceMotion}
            >
              <Card className="flex h-full flex-col justify-between p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-primary dark:bg-sky-900/50 dark:text-sky-300">
                      <TrendingUp size={18} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Performance Trend
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-primary dark:text-sky-300">
                    Weekly view
                  </span>
                </div>

                <div className="mt-6 flex h-44 items-end gap-2.5 sm:gap-3.5">
                  {TREND_DATA.map((item) => (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-primary to-sky-400 transition-all duration-300 dark:from-sky-600 dark:to-sky-300"
                        style={{ height: `${item.value}%` }}
                      />
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Track your practice consistency and spot strengths and areas to improve.
                </p>
              </Card>
            </ConvergeCard>

            <ConvergeCard
              index={1}
              total={2}
              scrollYProgress={scrollYProgress}
              isMobile={isMobile}
              shouldReduceMotion={shouldReduceMotion}
            >
              <div className="grid h-full gap-5">
                <Card className="p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta/15 text-terracotta dark:bg-terracotta/20 dark:text-terracotta-light">
                      <Flame size={18} />
                    </span>
                    <span className="font-display font-bold text-slate-900 dark:text-white">
                      Practice Streak
                    </span>
                  </div>

                  <div className="mt-4 font-display text-3xl font-extrabold tracking-tight text-primary dark:text-sky-300 sm:text-4xl">
                    Stay Consistent
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Build a steady daily speaking habit with gentle reminders and activity logs.
                  </p>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-primary dark:bg-sky-900/50 dark:text-sky-300">
                      <ChartLine size={18} />
                    </span>
                    <span className="font-display font-bold text-slate-900 dark:text-white">
                      Practice Progress
                    </span>
                  </div>

                  <div className="mt-4 font-display text-3xl font-extrabold tracking-tight text-primary dark:text-sky-300 sm:text-4xl">
                    Track Growth
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Review past sessions, reports, and personalized AI feedback anytime.
                  </p>
                </Card>
              </div>
            </ConvergeCard>
          </div>
        )}
      </div>
    </section>
  );
}