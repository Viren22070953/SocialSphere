import Spinner from "./Spinner";

const styles = {
  primary: "sphere-gradient text-white shadow-lg shadow-fuchsia-500/15 hover:-translate-y-0.5 hover:shadow-fuchsia-500/30",
  secondary:
    "bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:bg-white/8 dark:text-zinc-100 dark:hover:bg-white/14",
  outline:
    "border border-zinc-200 bg-transparent text-zinc-800 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-100 dark:hover:bg-white/8",
  danger: "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 dark:text-rose-400",
};

export default function Button({ children, className = "", loading = false, variant = "primary", ...props }) {
  return (
    <button
      className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold disabled:opacity-60 ${styles[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
