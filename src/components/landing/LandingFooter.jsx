import { Link } from "react-router-dom";
import prepFriendLogo from "../../assets/prep-friend-logo.png";

export default function LandingFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-14 dark:border-slate-800/80 dark:bg-[#0e1511]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={prepFriendLogo}
                alt="PrepFriend"
                className="h-8 w-8 rounded-lg object-cover shadow-sm"
              />
              <span className="font-display text-xl font-extrabold tracking-tight text-primary dark:text-sky-300">
                PrepFriend
              </span>
            </Link>

            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
              AI-powered English speaking practice platform helping learners
              improve communication skills, prepare for interviews, and build
              confidence through realistic conversations.
            </p>

            <p className="mt-5 text-xs font-medium text-slate-500">
              © 2026 PrepFriend. All rights reserved.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold text-slate-900 dark:text-white">
              Product
            </h4>

            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>AI Friend</li>
              <li>AI Interviewer</li>
              <li>AI English Coach</li>
              <li>Reports & Analytics</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold text-slate-900 dark:text-white">
              Resources
            </h4>

            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/how-to-use"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  How to Use
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Contact
                </Link>
              </li>

              <li>
                <a
                  href="#faq"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold text-slate-900 dark:text-white">
              Legal
            </h4>

            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms-services"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Terms & Services
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs font-medium text-slate-500 dark:border-slate-800/80">
          Practice. Improve. Succeed.
        </div>
      </div>
    </footer>
  );
}