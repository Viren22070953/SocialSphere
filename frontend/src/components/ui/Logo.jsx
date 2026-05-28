import { Link } from "react-router-dom";

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="sphere-gradient grid h-10 w-10 shrink-0 place-content-center rounded-2xl shadow-lg shadow-fuchsia-500/20">
        <span className="h-4 w-4 rounded-full border-[3px] border-white" />
      </span>
      {!compact && (
        <span className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
          Social<span className="gradient-text">Sphere</span>
        </span>
      )}
    </Link>
  );
}
