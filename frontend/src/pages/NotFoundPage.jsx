import { MoveLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-content-center px-5 text-center">
      <p className="gradient-text text-8xl font-black">404</p>
      <h1 className="mt-4 text-2xl font-black text-zinc-950 dark:text-white">Lost in the sphere</h1>
      <p className="mt-3 text-sm text-zinc-500">This page does not exist or has moved.</p>
      <Link to="/" className="sphere-gradient mx-auto mt-8 flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white">
        <MoveLeft size={17} /> Back home
      </Link>
    </main>
  );
}
