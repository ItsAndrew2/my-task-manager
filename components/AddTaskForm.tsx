"use client";

import { useState } from "react";

/**
 * COMPONENT: AddTaskForm
 * PURPOSE: Controlled form that lets the user add a new task.
 * TYPE: Client Component because it uses useState.
 * PROPS: onAdd receives the new task title and sends it to TaskBoard.
 */
export default function AddTaskForm({
  onAdd,
}: {
  onAdd: (title: string) => void;
}) {
  // The input text is state because React controls what appears in the field.
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Prevents the browser from refreshing the page when the form submits.
    event.preventDefault();

    // trim() blocks empty tasks or tasks with only spaces.
    if (!title.trim()) return;

    // Sends the clean title up to TaskBoard where the full task list lives.
    onAdd(title.trim());

    // Clears the input after adding a task.
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Add a new task..."
        className="flex-1 rounded-xl bg-slate-800 px-4 py-3 text-white outline-none ring-1 ring-slate-700 focus:ring-emerald-400"
      />

      <button
        type="submit"
        className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
      >
        Add
      </button>
    </form>
  );
}