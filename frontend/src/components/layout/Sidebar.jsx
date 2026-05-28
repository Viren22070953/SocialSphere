import { Bell, Compass, Home, LogOut, PlusSquare, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";
import Avatar from "../ui/Avatar";
import Logo from "../ui/Logo";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function Sidebar({ user, onCreate, onLogout }) {
  return (
    <aside className="glass-panel fixed bottom-5 left-5 top-5 z-30 hidden w-64 flex-col rounded-[2rem] p-5 lg:flex">
      <Logo />
      <button
        onClick={onCreate}
        className="sphere-gradient mt-10 flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/20 hover:-translate-y-0.5"
      >
        <PlusSquare size={19} />
        Create post
      </button>
      <nav className="mt-7 flex flex-1 flex-col gap-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ${
                isActive
                  ? "bg-violet-500/12 text-violet-600 dark:text-violet-300"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/5"
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="rounded-2xl bg-zinc-100/80 p-3 dark:bg-white/5">
        <NavLink to="/profile" className="flex items-center gap-3">
          <Avatar src={user?.profile} username={user?.username} className="h-10 w-10" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">@{user?.username}</p>
            <p className="text-xs text-zinc-500">View profile</p>
          </div>
        </NavLink>
        <button
          onClick={onLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-zinc-500 hover:bg-white hover:text-rose-500 dark:hover:bg-white/10"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
