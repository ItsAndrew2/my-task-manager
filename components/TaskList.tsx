import TaskCard from "./TaskCard";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

/**
 * COMPONENT: TaskList
 * PURPOSE: Displays the filtered list of tasks.
 * TYPE: Component that receives data through props.
 * PROPS: tasks, onToggle, onDelete
 */
export default function TaskList({
  tasks,
  onToggle,
  onDelete,
}: {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  // Conditional rendering shows a helpful message instead of a blank area.
  if (tasks.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
        No tasks to show.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}