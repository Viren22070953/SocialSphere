import { useEffect } from "react";
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeToast } from "../../store/uiSlice";

const toastStyles = {
  success: { icon: CheckCircle2, style: "text-emerald-600 dark:text-emerald-400" },
  error: { icon: CircleAlert, style: "text-rose-600 dark:text-rose-400" },
  info: { icon: Info, style: "text-violet-600 dark:text-violet-400" },
};

function Toast({ toast }) {
  const dispatch = useDispatch();
  const config = toastStyles[toast.type] || toastStyles.info;
  const Icon = config.icon;

  useEffect(() => {
    const timeout = window.setTimeout(() => dispatch(removeToast(toast.id)), 3500);
    return () => window.clearTimeout(timeout);
  }, [dispatch, toast.id]);

  return (
    <div className="glass-panel animate-float-in flex w-full items-center gap-3 rounded-2xl p-4 shadow-xl">
      <Icon className={config.style} size={20} />
      <p className="flex-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">{toast.message}</p>
      <button onClick={() => dispatch(removeToast(toast.id))} aria-label="Dismiss">
        <X className="text-zinc-400" size={17} />
      </button>
    </div>
  );
}

export default function ToastViewport() {
  const toasts = useSelector((state) => state.ui.toasts);

  return (
    <div className="pointer-events-auto fixed right-4 top-5 z-[70] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
