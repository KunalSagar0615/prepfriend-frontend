import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../common/UI";

const perks = [
  "AI Conversations",
  "Interview Preparation",
  "Progress Tracking",
  "Instant Feedback",
];

export default function CTASection({ serverReady, AuthCTA }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-sky-700/40 bg-gradient-to-br from-[#16231c] via-[#214233] to-[#2F6B4F] px-6 py-12 text-white shadow-demo sm:px-12 sm:py-16 md:p-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-sky-300/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-sky-100">
            Start Your Journey Today
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Ready to Improve Your English?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Practice conversations, prepare for interviews, receive instant AI
            feedback, and build confidence every day with PrepFriend.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {serverReady ? (
              <>
                <AuthCTA className="bg-white text-[#18231d] hover:bg-[#F6F5F0] hover:shadow-lg" />

                <Link to="/login">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="border-white/25 bg-white/10 text-white hover:border-white/40 hover:bg-white/20 dark:border-white/25 dark:bg-white/10 dark:text-white"
                  >
                    Login
                  </Button>
                </Link>
              </>
            ) : (
              <div className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm">
                <span>Sign-in service is starting up</span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="pf-warmup-dot" />
                  <span className="pf-warmup-dot" />
                  <span className="pf-warmup-dot" />
                </span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/85 sm:text-sm">
            {perks.map((perk) => (
              <span key={perk} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-sky-200" />
                {perk}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-white/70 sm:text-sm">
            <ArrowRight size={14} />
            <span>Start practicing in less than a minute</span>
          </div>
        </div>
      </div>
    </section>
  );
}