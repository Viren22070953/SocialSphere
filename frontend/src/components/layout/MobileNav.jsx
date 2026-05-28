import { Bell, Compass, Home, Plus, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/notifications", label: "Alerts", icon: Bell },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function MobileNav({ onCreate }) {
  return (
    <nav className="glass-panel fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-3xl p-2 lg:hidden">
      {items.slice(0, 2).map(({ to, label, icon: Icon }) => (
        <MobileLink key={to} to={to} label={label} Icon={Icon} />
      ))}
      <button
        onClick={onCreate}
        className="sphere-gradient -mt-8 grid h-14 w-14 place-content-center rounded-full text-white shadow-xl shadow-fuchsia-500/25"
        aria-label="Create post"
      >
        <Plus size={25} />
      </button>
      {items.slice(2).map(({ to, label, icon: Icon }) => (
        <MobileLink key={to} to={to} label={label} Icon={Icon} />
      ))}
    </nav>
  );
}

function MobileLink({ to, label, Icon }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      aria-label={label}
      className={({ isActive }) =>
        `grid h-12 w-12 place-content-center rounded-2xl ${
          isActive ? "bg-violet-500/15 text-violet-600 dark:text-violet-300" : "text-zinc-500"
        }`
      }
    >
      <Icon size={22} />
    </NavLink>
  );
}
