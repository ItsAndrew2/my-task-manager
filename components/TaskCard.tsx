"use client";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

/**
 * COMPONENT: TaskCard
 * PURPOSE: Shows one task with buttons to toggle or delete it.
 * TYPE: Client Component because it uses click events.
 * PROPS: task, onToggle, onDelete
 */
export default function TaskCard({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  // This class changes visually when a task is completed.
  // It is derived from task.completed, so it does not need its own state.
  const titleClass = task.completed
    ? "text-slate-500 line-through"
    : "text-white";

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-800 p-4">
      <span className={titleClass}>{task.title}</span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="rounded-lg bg-blue-500 px-3 py-2 text-sm font-bold text-white hover:bg-blue-400"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white hover:bg-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}