import { Clock3, MessageCircle, Trophy, Users } from "lucide-react";

const stats = [
  {
    icon: MessageCircle,
    value: "1,000+",
    label: "Conversations",
  },
  {
    icon: Users,
    value: "500+",
    label: "Practice Sessions",
  },
  {
    icon: Trophy,
    value: "50+",
    label: "Topics Covered",
  },
  {
    icon: Clock3,
    value: "24/7",
    label: "AI Availability",
  },
];

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#18261f] py-16 text-[#F6F5F0] sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-96 rounded-full bg-primary/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-80 rounded-full bg-terracotta/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-sky-200">
            PrepFriend in Numbers
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Trusted by Learners Every Day
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#dce6de] sm:text-lg">
            Focused practice sessions and real-world conversations help learners
            build confidence one step at a time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.09] sm:p-8"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-200/15 text-sky-200 sm:mb-5 sm:h-14 sm:w-14">
                  <Icon size={24} />
                </div>

                <div className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </div>

                <div className="mt-1.5 text-xs font-medium text-[#d4e0d7] sm:text-sm">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}