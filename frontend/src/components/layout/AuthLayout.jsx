import { Outlet } from "react-router-dom";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

export default function AuthLayout() {
  return (
    <main className="relative grid min-h-screen items-center px-4 py-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <section className="mx-auto hidden max-w-xl lg:block">
        <Logo />
        <p className="mt-16 text-6xl font-black leading-[1.08] tracking-tight text-zinc-950 dark:text-white">
          Share life in your <span className="gradient-text">own orbit.</span>
        </p>
        <p className="mt-7 max-w-md text-lg leading-8 text-zinc-500 dark:text-zinc-400">
          Catch moments, build circles, and discover the energy of your community.
        </p>
        <div className="mt-12 flex gap-3">
          {["Create", "Connect", "Glow"].map((word) => (
            <span
              key={word}
              className="rounded-full border border-violet-200 bg-violet-500/5 px-5 py-2 text-sm font-bold text-violet-600 dark:border-violet-400/15 dark:text-violet-300"
            >
              {word}
            </span>
          ))}
        </div>
      </section>
      <section className="glass-panel mx-auto w-full max-w-md rounded-[2rem] p-6 shadow-xl sm:p-9">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <Outlet />
      </section>
    </main>
  );
}
