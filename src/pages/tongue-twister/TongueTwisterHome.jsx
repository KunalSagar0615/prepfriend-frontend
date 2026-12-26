import {
  ArrowLeft,
  FileText,
  Mic2,
  PlayCircle,
  Sparkles,
  Trophy,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  Button,
  Loader,
} from "../../components/common/UI";

import { tongueTwisterService } from "../../services/tongueTwisterService";
import { getErrorMessage } from "../../utils/errorMessages";

const isValidSessionId = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return false;
  }

  return /^\d+$/.test(String(value).trim());
};

export const TongueTwisterHome = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);

      try {
        const statsData = await tongueTwisterService.getStats();
        if (isMounted) setStats(statsData || null);
      } catch (error) {
        if (isMounted) {
          toast.error(
            getErrorMessage(error)
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================================
  // BACK TO DASHBOARD
  // =========================================================

  const handleBack = () => {
    navigate("/dashboard");
  };

  // =========================================================
  // START SESSION
  // =========================================================

  const handleStartSession = async () => {
    if (starting) return;

    setStarting(true);

    try {
      const session =
        await tongueTwisterService.start();

      const sessionId =
        session?.sessionId ?? null;

      if (!isValidSessionId(sessionId)) {
        console.error(
          "Invalid Tongue Twister session returned:",
          session
        );

        toast.error(
          "Unable to start Tongue Twister session."
        );

        return;
      }

      navigate(
        `/tongue-twister/session/${String(
          sessionId
        )}`,
        {
          state: {
            session,
          },
        }
      );
    } catch (error) {
      console.error(
        "Tongue Twister start error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );
    } finally {
      setStarting(false);
    }
  };

  const completedSessions =
    stats?.completedSessions ?? 0;

  const totalSessions =
    stats?.totalSessions ?? 0;

  const totalPassages =
    stats?.totalPassages ?? 0;

  return (
    <div className="space-y-5">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="rounded-2xl border border-slate-200/80 bg-transparent px-6 py-5 dark:border-slate-800">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* LEFT CONTENT */}

          <div className="max-w-3xl">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">

                <Mic2
                  className="h-5 w-5 text-primary"
                />

              </div>

              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                Tongue Twister
              </span>

            </div>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
              Train your pronunciation
            </h2>

            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
              Challenge yourself with difficult
              English passages designed to improve
              pronunciation, clarity, fluency, and
              speaking confidence.
            </p>

          </div>

          {/* RIGHT */}

          <div className="flex min-w-[200px] flex-col gap-1">

            <button
              type="button"
              onClick={handleBack}
              className="flex items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </button>

            <Button
              onClick={handleStartSession}
              disabled={starting}
              className="w-full"
            >
              {starting ? (
                <Loader />
              ) : (
                <span className="flex items-center gap-2">
                  <PlayCircle size={17} />
                  Start Practice
                </span>
              )}
            </Button>

          </div>

        </div>

      </section>

      {/* =====================================================
          STATISTICS
      ===================================================== */}

      {loading ? (

        <div className="flex h-24 items-center justify-center">

          <Loader />

        </div>

      ) : (

        <section className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          {/* COMPLETED */}

          <div className="flex items-center gap-3 px-3 py-3 first:pl-0 sm:py-2">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">

              <Trophy
                className="h-5 w-5 text-primary"
              />

            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {completedSessions}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Completed Twisters
              </p>
            </div>

          </div>

          {/* SESSIONS */}

          <div className="flex items-center gap-3 px-3 py-3 sm:py-2">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">

              <Sparkles
                className="h-5 w-5 text-emerald-500"
              />

            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {totalSessions}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Sessions
              </p>
            </div>

          </div>

          {/* PASSAGES */}

          <div className="flex items-center gap-3 px-3 py-3 last:pr-0 sm:py-2">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">

              <FileText
                className="h-5 w-5 text-blue-500"
              />

            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {totalPassages}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Passages Practiced
              </p>
            </div>

          </div>

        </section>

      )}

      <section className="pf-reports-link flex flex-wrap items-center gap-3">
        <span className="pf-report-icon"><FileText size={22}/></span>
        <div className="min-w-0 flex-1"><h3 className="font-bold">Passage history</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">View or manage saved passages in Reports &amp; history.</p></div>
        <Button variant="secondary" onClick={() => navigate("/reports?mode=TONGUE_TWISTER")}>Open history</Button>
      </section>
    </div>
  );
};