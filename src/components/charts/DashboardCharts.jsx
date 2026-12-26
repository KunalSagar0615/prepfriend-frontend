import { usePracticeHealth } from "../../hooks/usePracticeHealth";
import {
  ArrowUpRight, ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  FileBarChart2,
  Flame,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Volume2,
  Waves,
} from "lucide-react";

const DashboardActionCard = ({
  title,
  description,
  stat,
  statLabel,
  icon: Icon,
  statIcon: StatIcon,
  health,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(max-width: 1023px)").matches ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--card-x", `${(0.5 - (event.clientY - rect.top) / rect.height) * 4}deg`);
        event.currentTarget.style.setProperty("--card-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 5}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--card-x");
        event.currentTarget.style.removeProperty("--card-y");
      }}
      className="
        pf-action group relative w-full overflow-hidden rounded-2xl
        border border-slate-200/80
        bg-white p-5 text-left
        shadow-sm
        transition-all duration-300
        hover:border-sky-300
        hover:shadow-lg hover:shadow-sky-500/10
        dark:border-slate-800
        dark:bg-slate-900
        dark:hover:border-sky-700
        sm:p-6
      "
    >
      {/* Decorative glow */}
      <div
        className="
          pointer-events-none absolute -right-12 -top-12
          h-32 w-32 rounded-full
          bg-sky-100/60 blur-2xl
          transition-all duration-300
          group-hover:bg-sky-200/80
          dark:bg-sky-950/35
          dark:group-hover:bg-sky-900/45
        "
      />

      <div className="relative flex h-full flex-col">
        {/* Top */}
        <div className="flex items-start justify-between">
          <div
            className="
              pf-action-icon flex h-11 w-11 items-center justify-center
              rounded-xl bg-sky-50 text-sky-600
              transition-all duration-300
              dark:bg-sky-950/50
              dark:text-sky-400
            "
          >
            <Icon size={21} strokeWidth={2} />
          </div>

          <div
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full text-slate-400
              transition-all duration-300
              group-hover:bg-sky-50
              group-hover:text-sky-600
              dark:group-hover:bg-sky-950/50
              dark:group-hover:text-sky-300
            "
          >
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>

        {/* Content */}
        <div className="mt-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h2>

          <p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        {/* Stat */}
        <div className="pf-action-stat mt-auto flex items-center gap-2 border-t border-slate-200/60 pt-4 dark:border-slate-700/60">
          <StatIcon size={16} className="text-primary dark:text-sky-300" />

          <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {stat}
          </span>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            {Number(stat) === 1 ? "completed session" : statLabel}
          </span>
          {health && health !== "UP" && <span className="ml-auto text-xs text-amber-600 dark:text-amber-300" role="status">Starting…</span>}
        </div>
      </div>
    </button>
  );
};

export const DashboardHero = ({
  stats,
  userName = "User",
  onFriendPractice,
  onTeacherPractice,
  onInterviewerPractice,
  onCustomPractice,
  onTongueTwister,
  onReports,
}) => {

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 21) return "Good Evening";

    return "Good Night";
  };

  const greeting = getGreeting();
  const services = usePracticeHealth();
  const health = (key, needsAi = true) => services[key] === "UP" && needsAi && services.ai && services.ai !== "UP" ? services.ai : services[key];

  const actions = [
    {
      title: "Practice with AI Friend",
      health: health("ai-friend"),
      description:
        "Practice everyday English conversations with your AI Friend.",
      icon: MessageCircle,
      stat: stats?.modeUsage?.FRIEND ?? "…",
      statLabel: "completed sessions",
      statIcon: Flame,
      onClick: onFriendPractice,
    },
    {
      title: "Practice with AI Teacher",
      health: health("ai-teacher"),
      description:
        "Improve your grammar, vocabulary and spoken English.",
      icon: GraduationCap,
      stat: stats?.modeUsage?.ENGLISH_COACH ?? "…",
      statLabel: "completed sessions",
      statIcon: CalendarDays,
      onClick: onTeacherPractice,
    },
    {
      title: "Practice with Interviewer",
      health: health("interviewer"),
      description:
        "Prepare for HR and technical interviews with AI.",
      icon: Briefcase,
      stat: stats?.modeUsage?.INTERVIEW ?? "…",
      statLabel: "completed sessions",
      statIcon: Waves,
      onClick: onInterviewerPractice,
    },
    {
      title: "Custom Practice",
      health: health("custom-practice"),
      description:
        "Practice with your own questions and practice exactly what you want.",
      stat: stats?.modeUsage?.CUSTOM_PRACTICE ?? "…",
      statLabel: "completed sessions",
      icon: Sparkles,
      statIcon: CalendarDays,
      onClick: onCustomPractice,
    },
    {
      title: "Tongue Twister",
      health: health("tongue-twister", false),
      description:
        "Improve your pronunciation, speaking clarity and English fluency.",
      stat: stats?.modeUsage?.TONGUE_TWISTER ?? "…",
      statLabel: "completed sessions",
      icon: Volume2,
      statIcon: CheckCircle2,
      onClick: onTongueTwister,
    },
  ];

  return (
    <section>
      <div className="pf-welcome">
        <div className="pf-welcome-copy">
          <p className="pf-welcome-kicker"><Sparkles size={15}/> YOUR PRACTICE SPACE</p>
          <h1>{greeting}, <span>{userName}</span></h1>
          <p>Build confidence one conversation at a time.</p>
          <div className="pf-summary">
            {[
              { label: "Day streak", value: stats?.currentStreak, Icon: Flame },
              { label: "Sessions", value: stats?.totalSessions, Icon: Waves },
              { label: "Practice days", value: stats?.practiceDays, Icon: CalendarDays },
            ].map(({ label, value, Icon }) => (
              <div key={label}><Icon size={17}/><strong>{value ?? "…"}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
        <div className="pf-welcome-art" aria-hidden="true">
          <div className="pf-art-ring"/><div className="pf-art-ring pf-art-ring-two"/>
          <div className="pf-art-core"><MessageCircle size={48} strokeWidth={1.5}/></div>
          <div className="pf-art-satellite pf-art-one"><Sparkles size={22}/></div>
          <div className="pf-art-satellite pf-art-two"><GraduationCap size={24}/></div>
        </div>
      </div>
      <div className="pf-aurora-practice">
        <div className="pf-aurora-bg" aria-hidden="true">
          <div className="pf-aurora-wave pf-aurora-green" />
          <div className="pf-aurora-wave pf-aurora-clay" />
          <div className="pf-aurora-wave pf-aurora-mint" />
        </div>

        <div className="pf-section-heading"><div><h2>Choose your practice</h2><p>Find the right way to improve today.</p></div></div>
        <div className="pf-action-grid pf-five-grid grid gap-4">
          {actions.map((action) => (
            <DashboardActionCard
              key={action.title}
              {...action}
            />
          ))}
        </div>
      </div>
      <button type="button" onClick={onReports} className="pf-reports-link group mt-5 flex w-full flex-wrap items-center gap-4 text-left">
        <span className="pf-report-icon"><FileBarChart2 size={25}/></span>
        <span className="min-w-0 flex-1"><strong className="block text-lg font-bold">Reports &amp; history</strong><span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">Review feedback, download PDFs and manage saved practice.</span></span>
        <span className="inline-flex items-center gap-2 font-bold text-primary dark:text-sky-300">Open reports <ArrowRight size={19} className="transition group-hover:translate-x-1"/></span>
      </button>
    </section>
  );
};