import { Star } from "lucide-react";
import { Card } from "../common/UI";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Software Developer",
    initials: "RS",
    review:
      "PrepFriend helped me improve my interview confidence significantly. The AI interviewer feels surprisingly realistic.",
  },
  {
    name: "Priya Patel",
    role: "College Student",
    initials: "PP",
    review:
      "I use PrepFriend daily to practice English conversations. My fluency and confidence have improved a lot.",
  },
  {
    name: "Amit Verma",
    role: "Job Seeker",
    initials: "AV",
    review:
      "The instant feedback and progress reports helped me identify weaknesses and improve consistently.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="pf-section-kicker">Testimonials</span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
          What Learners Say About PrepFriend
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          Focused daily sessions help learners build fluency and walk into
          real conversations feeling prepared.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3">
        {testimonials.map((item) => (
          <Card
            key={item.name}
            className="flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-card-hover dark:hover:border-sky-700/70"
          >
            <div className="mb-4 flex gap-0.5" aria-label="5 out of 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className="fill-terracotta text-terracotta"
                />
              ))}
            </div>

            <p className="flex-1 text-sm leading-7 text-slate-700 dark:text-slate-200 sm:text-[15px]">
              “{item.review}”
            </p>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 font-display text-xs font-bold text-primary dark:bg-sky-900/60 dark:text-sky-200">
                {item.initials}
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.role}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}