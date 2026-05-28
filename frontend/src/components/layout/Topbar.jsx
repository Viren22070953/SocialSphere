import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Avatar from "../ui/Avatar";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

export default function Topbar({ user }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const submitSearch = (event) => {
    event.preventDefault();
    const username = search.trim().replace(/^@/, "");
    if (username) navigate(`/profile/${username}`);
  };

  return (
    <header className="sticky top-0 z-20 mb-6 flex items-center justify-between gap-3 bg-[#f8f7fb]/80 py-4 backdrop-blur-xl dark:bg-[#08080f]/80 lg:pt-6">
      <div className="lg:hidden">
        <Logo compact />
      </div>
      <form onSubmit={submitSearch} className="relative mx-auto w-full max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Find a username..."
          className="w-full rounded-2xl border border-zinc-200 bg-white/80 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
        />
      </form>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button onClick={() => navigate("/profile")} className="hidden sm:block lg:hidden">
          <Avatar src={user?.profile} username={user?.username} className="h-11 w-11" />
        </button>
      </div>
    </header>
  );
}
