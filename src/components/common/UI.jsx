import { Loader2, Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export const Card = ({ className = "", children }) => (
  <div className={`glass rounded-2xl p-5 shadow-card ${className}`}>{children}</div>
);

export const Button = ({
  className = "",
  children,
  variant = "primary",
  size = "md",
  ...props
}) => {
  const styles = {
    primary:
      "bg-primary text-white shadow-sm shadow-primary/20 hover:bg-primary-dark hover:shadow-md hover:shadow-primary/25 active:scale-[0.985]",
    secondary:
      "border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-slate-300 hover:bg-slate-100 active:scale-[0.985] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800",
    ghost:
      "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
    danger:
      "bg-rose-600 text-white shadow-sm hover:bg-rose-700 active:scale-[0.985]",
  };

  const sizes = {
    sm: "rounded-lg px-3 py-1.5 text-xs sm:text-sm",
    md: "rounded-xl px-4 py-2 text-sm",
    lg: "rounded-xl px-5 py-2.5 text-sm sm:text-base",
  };

  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input = ({
  label,
  className = "",
  autoCapitalize = "none",
  autoCorrect = "off",
  spellCheck = false,
  ...props
}) => (
  <label className="flex w-full flex-col gap-1.5 text-sm">
    {label && (
      <span className="font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
    )}
    <input
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      spellCheck={spellCheck}
      className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 ${className}`}
      {...props}
    />
  </label>
);

export const Loader = () => <Loader2 className="h-5 w-5 animate-spin" />;

export const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 sm:h-10 sm:w-10 ${className}`}
      aria-label="Toggle Theme"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
};

export const StatCard = ({ title, value }) => (
  <Card>
    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
    <p className="mt-2 font-display text-3xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
      {value}
    </p>
  </Card>
);

export const SidebarLink = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
        isActive
          ? "bg-primary text-white shadow-sm"
          : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
      }`
    }
  >
    <Icon size={17} /> {label}
  </NavLink>
);
