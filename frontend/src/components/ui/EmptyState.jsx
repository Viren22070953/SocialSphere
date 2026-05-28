export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="glass-panel flex flex-col items-center rounded-[2rem] px-7 py-14 text-center">
      {Icon && (
        <div className="mb-5 grid h-14 w-14 place-content-center rounded-2xl bg-violet-500/10 text-violet-500">
          <Icon size={27} />
        </div>
      )}
      <h3 className="text-lg font-bold text-zinc-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500 dark:text-zinc-400">{description}</p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}
