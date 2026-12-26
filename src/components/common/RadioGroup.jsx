export const RadioGroup = ({ label, name, options, value, onChange }) => (
  <fieldset className="space-y-3">
    {label && (
      <legend className="font-display text-sm font-bold text-slate-800 dark:text-slate-100">
        {label}
      </legend>
    )}
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <label
            key={option.value}
            className={`group flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200 ${
              selected
                ? "border-primary bg-sky-100/80 shadow-sm ring-2 ring-primary/15 dark:border-sky-400 dark:bg-sky-900/35 dark:ring-sky-400/20"
                : "border-slate-200 bg-white/80 hover:border-sky-300 hover:bg-sky-50/70 dark:border-slate-700/80 dark:bg-slate-900/70 dark:hover:border-sky-700 dark:hover:bg-slate-800/80"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                selected
                  ? "border-primary bg-primary dark:border-sky-300 dark:bg-sky-300"
                  : "border-slate-300 bg-white group-hover:border-primary/60 dark:border-slate-600 dark:bg-slate-900"
              }`}
            >
              {selected && (
                <span className="h-2 w-2 rounded-full bg-white dark:bg-[#101814]" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {option.label}
              </span>
              {option.description && (
                <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </div>
  </fieldset>
);
