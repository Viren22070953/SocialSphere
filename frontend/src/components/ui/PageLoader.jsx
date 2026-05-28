import Spinner from "./Spinner";

export default function PageLoader({ message = "Loading your sphere..." }) {
  return (
    <div className="flex min-h-[42vh] flex-col items-center justify-center gap-4 text-zinc-500 dark:text-zinc-400">
      <Spinner size="lg" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
