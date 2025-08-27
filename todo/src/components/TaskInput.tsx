"use client";

import { useState } from "react";
interface TaskInputProps {
  addTask: (text: string) => void;
}

export default function TaskInput({ addTask }: TaskInputProps) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    addTask(text);
    setText(""); // clear input after adding
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border p-2 rounded w-64 text-black"
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  );
}
