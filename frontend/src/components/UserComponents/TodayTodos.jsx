import React from "react";

const TodayTodos = ({ tasks, onEdit, onDelete, onMarkCompleted }) => {
  const today = new Date();
  const isToday = (dateStr) => {
    if (!dateStr) return false;
    const date = new Date(dateStr);
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };
  const todayTasks = tasks.filter(
    (task) => isToday(task.due) && task.status !== "Completed"
  );
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Today's To-dos</h2>
      <ul>
        {todayTasks.length === 0 && <li className="text-gray-500">No to-dos due today.</li>}
        {todayTasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 rounded p-3 mb-3 shadow-sm"
          >
            <div className="flex-1">
              <div className="font-medium text-lg">{task.text}</div>
              <div className="text-sm text-gray-500">Due: {task.due ? new Date(task.due).toLocaleString() : "-"}</div>
              <div className="text-sm text-gray-500">Category: {task.category} | Status: {task.status} | Priority: {task.priority}</div>
            </div>
            <div className="flex gap-2 mt-2 sm:mt-0">
              <button onClick={() => onEdit(task)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition">Edit</button>
              <button onClick={() => onDelete(task.id)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition">Delete</button>
              {task.status !== "Completed" && (
                <button onClick={() => onMarkCompleted(task.id)} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition">Mark Completed</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodayTodos;
