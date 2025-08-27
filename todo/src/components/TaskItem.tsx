"use client";

import { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

export default function TaskItem({ task, toggleTask, deleteTask }: TaskItemProps) {
  return (
    <li className="flex justify-between items-center bg-white p-2 rounded shadow">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggleTask(task.id)}
        />
        <span className={task.done ? "line-through text-gray-500" : ""}>
          {task.text}
        </span>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 hover:text-red-700"
      >
        ✖
      </button>
    </li>
  );
}
