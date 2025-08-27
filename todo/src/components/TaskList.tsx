"use client";

import TaskItem from "./TaskItem";
import { Task } from "../types/task";

interface TaskListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

export default function TaskList({ tasks, toggleTask, deleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="w-full max-w-md space-y-2 text-black">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}
