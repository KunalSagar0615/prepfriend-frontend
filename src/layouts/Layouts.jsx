import { ArrowLeft, Settings, Users, FileBarChart2 } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { ThemeToggle } from "../components/common/UI";
import prepFriendLogo from "../assets/prep-friend-logo.png";

/* =========================================================
   AUTH LAYOUT
   ========================================================= */

export const AuthLayout = () => (
  <div className="pf-auth flex min-h-screen flex-col px-4 py-6 sm:px-6 sm:py-8">
    <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
      <Link
        to="/"
        className="group inline-flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-sky-300"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-0.5"
        />
        <img
          src={prepFriendLogo}
          alt="PrepFriend"
          className="h-7 w-7 rounded-md object-cover shadow-sm"
        />
        <span className="font-display text-base font-extrabold tracking-tight text-primary dark:text-sky-300">
          PrepFriend
        </span>
      </Link>
      <ThemeToggle />
    </div>

    <div className="flex flex-1 items-center justify-center py-6">
      <div className="w-full max-w-2xl">
        <Outlet />
      </div>
    </div>
  </div>
);

/* =========================================================
   USER NAVBAR
   ========================================================= */

const UserNavbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#F6F5F0]/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#101814]/90">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/dashboard" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img
            src={prepFriendLogo}
            alt="PrepFriend"
            className="h-9 w-9 shrink-0 rounded-lg object-cover shadow-sm transition duration-200 group-hover:scale-105 sm:h-10 sm:w-10"
          />

          <div className="min-w-0 leading-tight">
            <p className="font-display truncate text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              PrepFriend
            </p>

            <p className="hidden truncate text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Your AI Friend for Better Conversations & Interview Preparation
            </p>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <NavLink to="/reports" aria-label="Reports" title="Reports & history" className={({isActive}) => `pf-nav-report flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition hover:border-primary hover:text-primary sm:h-10 ${isActive ? "bg-primary text-white border-primary" : "border-slate-200 bg-white/80 text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"}`}>
            <FileBarChart2 size={18}/><span className="hidden md:inline">Reports</span>
          </NavLink>
          <ThemeToggle />
          <Link
            to="/settings"
            aria-label="Settings"
            title="Settings"
            className="group flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-100 hover:text-primary dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300 sm:h-10 sm:w-10"
          >
            <Settings
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

/* =========================================================
   USER FOOTER
   ========================================================= */

const UserFooter = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <img
            src={prepFriendLogo}
            alt="PrepFriend"
            className="h-6 w-6 rounded-sm object-cover"
          />
          <span className="font-display">PrepFriend</span>
        </div>

        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Practice. Improve. Succeed.
        </p>
      </div>
    </footer>
  );
};

/* =========================================================
   USER LAYOUT
   ========================================================= */

export const UserLayout = () => {
  return (
    <div className="pf-workspace flex min-h-screen flex-col text-slate-900 transition-colors dark:text-slate-100">
      <UserNavbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <Outlet />
      </main>

      <UserFooter />
    </div>
  );
};

/* =========================================================
   ADMIN NAVBAR
   ========================================================= */

const adminLinks = [
  {
    to: "/admin/users",
    icon: Users,
    label: "Users",
  },
];

const AdminNavbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F6F5F0]/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#101814]/90">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/admin" className="group flex items-center gap-2.5 sm:gap-3">
          <img
            src={prepFriendLogo}
            alt="PrepFriend"
            className="h-9 w-9 rounded-lg object-cover shadow-sm transition duration-200 group-hover:scale-105"
          />

          <div className="leading-tight">
            <p className="font-display text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              PrepFriend
            </p>

            <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:block">
              Admin Panel
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="ml-auto flex items-center gap-1 sm:gap-2">
          {adminLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300 sm:px-4"
              >
                <Icon
                  size={17}
                  className="transition-transform duration-200 group-hover:scale-110"
                />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/admin/settings"
            aria-label="Admin Settings"
            title="Settings"
            className="group flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-sm transition hover:bg-slate-100 hover:text-primary dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300 sm:h-10 sm:w-10"
          >
            <Settings
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

/* =========================================================
   ADMIN FOOTER
   ========================================================= */

const AdminFooter = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/70 bg-white/70 dark:border-slate-800/70 dark:bg-slate-950/70">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <img
            src={prepFriendLogo}
            alt="PrepFriend"
            className="h-6 w-6 rounded-sm object-cover"
          />
          <span className="font-display">PrepFriend</span>
        </div>

        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Practice. Improve. Succeed.
        </p>
      </div>
    </footer>
  );
};

/* =========================================================
   ADMIN LAYOUT
   ========================================================= */

const AdminShell = () => {
  return (
    <div className="pf-workspace flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
      <AdminNavbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <AdminFooter />
    </div>
  );
};

export const AdminLayout = () => <AdminShell />;