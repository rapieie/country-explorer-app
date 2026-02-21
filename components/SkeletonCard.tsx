export default function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-600 dark:bg-slate-900">
      <div className="h-44 w-full bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700/80" />
        <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700/80" />
        <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700/80" />
      </div>
    </div>
  );
}
