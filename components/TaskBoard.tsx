"use client";

import { useEffect, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type Filter = "all" | "active" | "done";

/**
 * COMPONENT: TaskBoard
 * PURPOSE: Main brain of the app. It owns task state, filter state,
 * localStorage syncing, and passes data/functions to child components.
 * TYPE: Client Component because it uses useState and useEffect.
 * PROPS: None
 */
export default function TaskBoard() {
  // Tasks stay in state because adding, deleting, or toggling tasks
  // must cause React to re-render the screen.
  const [tasks, setTasks] = useState<Task[]>([]);

  // Filter stays separate from tasks because changing the view should
  // not change the actual task data.
  const [filter, setFilter] = useState<Filter>("all");

  // This effect loads saved tasks once after the component appears
  // in the browser. localStorage only exists in the browser.
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // This effect saves tasks every time the task list changes.
  // The dependency array [tasks] makes the sync automatic.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // These values are derived from tasks, so they do not need
  // their own state. This prevents duplicated state bugs.
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  // This derived array controls what the user sees based on the filter.
  // The original task list is not changed.
  const visibleTasks =
    filter === "active"
      ? tasks.filter((task) => !task.completed)
      : filter === "done"
      ? tasks.filter((task) => task.completed)
      : tasks;

  function handleAddTask(title: string) {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };

    // Spread creates a new array instead of mutating the old one.
    // React detects this new array and updates the UI.
    setTasks([...tasks, newTask]);
  }

  function handleToggleTask(id: number) {
    // map creates a new array. Only the matching task gets updated.
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id: number) {
    // filter creates a new array without the deleted task.
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    // Keeps only active tasks, removing all completed tasks at once.
    setTasks(tasks.filter((task) => !task.completed));
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-3xl bg-slate-900 p-8 shadow-lg">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-emerald-400">
            Project 10
          </p>
          <h1 className="text-4xl font-bold">My Task Manager</h1>
          <p className="mt-3 text-slate-300">
            Add, track, filter, and clear tasks in a custom dashboard.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-[1fr_280px]">
          <main className="rounded-3xl bg-slate-900 p-6">
            <AddTaskForm onAdd={handleAddTask} />

            <div className="my-6 flex flex-wrap gap-3">
              {(["all", "active", "done"] as Filter[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setFilter(option)}
                  className={`rounded-full px-4 py-2 text-sm font-bold ${
                    filter === option
                      ? "bg-emerald-400 text-slate-950"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>

            <TaskList
              tasks={visibleTasks}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          </main>

          <TaskStats
            total={tasks.length}
            active={activeCount}
            completed={completedCount}
            onClearCompleted={handleClearCompleted}
          />
        </div>
      </div>
    </section>
  );
}