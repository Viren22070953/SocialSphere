import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, children, className = "max-w-lg" }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <button className="absolute inset-0" aria-label="Close modal" onClick={onClose} />
      <section
        className={`animate-float-in glass-panel relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] p-6 shadow-2xl sm:rounded-[2rem] ${className}`}
      >
        <header className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/10"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
