import React from "react";

const ArchiveTodos = ({ tasks }) => {
  const completedTasks = tasks.filter((task) => task.status === "Completed");
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Archive (Completed To-dos)</h2>
      <ul>
        {completedTasks.length === 0 && <li className="text-gray-500">No completed to-dos.</li>}
        {completedTasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 rounded p-3 mb-3 shadow-sm"
          >
            <div className="flex-1">
              <div className="font-medium text-lg">{task.text}</div>
              <div className="text-sm text-gray-500">Due: {task.due ? new Date(task.due).toLocaleString() : "-"}</div>
              <div className="text-sm text-gray-500">Category: {task.category} | Status: {task.status} | Priority: {task.priority}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ArchiveTodos;
