import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { Button, ThemeToggle } from "../components/common/UI";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/constants";
import prepFriendLogo from "../assets/prep-friend-logo.png";

import HeroSection from "../components/landing/HeroSection";
import HowItWorks from "../components/landing/HowItWorks";
import StatsSection from "../components/landing/StatsSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import FAQSection from "../components/landing/FAQSection";
import CTASection from "../components/landing/CTASection";
import LandingFooter from "../components/landing/LandingFooter";
import ExplorePrepFriend from "../components/landing/ExplorePrepFriend";

const AuthCTA = ({ className = "" }) => {
  const { isAuthenticated } = useAuth();

  return (
    <Link to={isAuthenticated ? "/dashboard" : "/register"}>
      <Button size="lg" className={`gap-2 ${className}`}>
        {isAuthenticated ? "Open dashboard" : "Start practicing"}
        <ArrowRight size={16} />
      </Button>
    </Link>
  );
};

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [serverReady, setServerReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let timer;
    const controller = new AbortController();
    const checkHealth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/warmup`, { signal: controller.signal });
        const data = await response.json();
        if (!cancelled && (data.authReady ?? data.status === "UP")) {
          setServerReady(true);
          return;
        }
      } catch {
        // Auth service still waking up.
      }
      if (!cancelled) timer = setTimeout(checkHealth, 3000);
    };
    checkHealth();
    return () => { cancelled = true; clearTimeout(timer); controller.abort(); };
  }, []);

  return (
    <div className="pf-landing flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#F6F5F0]/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#101814]/95">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex shrink-0 items-center gap-2 sm:gap-2.5">
            <img
              src={prepFriendLogo}
              alt="PrepFriend"
              className="h-8 w-8 rounded-lg object-cover shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-primary dark:text-sky-300 sm:text-xl">
              PrepFriend
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <ThemeToggle />

            {serverReady ? (
              <>
                <Link to="/login">
                  <Button variant="secondary" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">
                    Register
                  </Button>
                </Link>
              </>
            ) : (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-xl border border-amber-300/70 bg-amber-50/95 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:border-amber-700/50 dark:bg-amber-950/50 dark:text-amber-200 sm:px-3.5 sm:py-2 sm:text-sm"
              >
                <span className="whitespace-nowrap sm:hidden">Starting login</span>
                <span className="hidden whitespace-nowrap sm:inline">
                  Preparing sign-in
                </span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="pf-warmup-dot" />
                  <span className="pf-warmup-dot" />
                  <span className="pf-warmup-dot" />
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="relative overflow-x-clip">
        <HeroSection
          serverReady={serverReady}
          isAuthenticated={isAuthenticated}
          AuthCTA={AuthCTA}
        />

        <HowItWorks />

        <ExplorePrepFriend />

        <StatsSection />

        <TestimonialsSection />

        <section id="faq">
          <FAQSection />
        </section>

        <CTASection
          serverReady={serverReady}
          isAuthenticated={isAuthenticated}
          AuthCTA={AuthCTA}
        />
      </main>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
}