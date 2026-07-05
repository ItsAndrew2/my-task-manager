"use client";

/**
 * COMPONENT: TaskStats
 * PURPOSE: Shows live task counts and clears completed tasks.
 * TYPE: Client Component because it has a click event.
 * PROPS: total, active, completed, onClearCompleted
 */
export default function TaskStats({
  total,
  active,
  completed,
  onClearCompleted,
}: {
  total: number;
  active: number;
  completed: number;
  onClearCompleted: () => void;
}) {
  return (
    <aside className="rounded-3xl bg-slate-900 p-6">
      <h2 className="mb-5 text-2xl font-bold">Stats</h2>

      <div className="space-y-4">
        <div className="rounded-2xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">Total Tasks</p>
          <p className="text-3xl font-bold">{total}</p>
        </div>

        <div className="rounded-2xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">Active</p>
          <p className="text-3xl font-bold text-blue-400">{active}</p>
        </div>

        <div className="rounded-2xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">Completed</p>
          <p className="text-3xl font-bold text-emerald-400">{completed}</p>
        </div>
      </div>

      <button
        onClick={onClearCompleted}
        className="mt-6 w-full rounded-xl bg-red-500 px-4 py-3 font-bold text-white hover:bg-red-400"
      >
        Clear Completed
      </button>
    </aside>
  );
}