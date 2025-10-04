import React, { useState } from "react";

// Dummy data for demonstration
const initialTasks = [
  { id: 1, title: "Task 1", assignedTo: "User A" },
  { id: 2, title: "Task 2", assignedTo: "User B" },
];

const users = ["User A", "User B", "User C"];

const TodoControl = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState({ title: "", assignedTo: users[0] });
  const [editingTask, setEditingTask] = useState(null);

  // Add a new task
  const handleAddTask = () => {
    if (!newTask.title) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask.title, assignedTo: newTask.assignedTo },
    ]);
    setNewTask({ title: "", assignedTo: users[0] });
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Start editing a task
  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  // Save edited task
  const handleSaveEdit = () => {
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? editingTask : task
      )
    );
    setEditingTask(null);
  };

  // Dashboard: show total tasks and users
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Admin Dashboard</h2>
      <div className="mb-2">
        <span className="font-semibold">Total Tasks:</span> {tasks.length}
      </div>
      <div className="mb-6">
        <span className="font-semibold">Users:</span> {users.join(", ")}
      </div>

      <h3 className="text-lg font-semibold mb-2 text-blue-600">Assign New Task</h3>
      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          type="text"
          placeholder="Task Title"
          value={newTask.title}
          onChange={(e) =>
            setNewTask({ ...newTask, title: e.target.value })
          }
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
        />
        <select
          value={newTask.assignedTo}
          onChange={(e) =>
            setNewTask({ ...newTask, assignedTo: e.target.value })
          }
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
        >
          {users.map((user) => (
            <option key={user}>{user}</option>
          ))}
        </select>
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>

      <h3 className="text-lg font-semibold mb-2 text-blue-600">All Tasks</h3>
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 rounded p-3 mb-3 shadow-sm"
          >
            {editingTask && editingTask.id === task.id ? (
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, title: e.target.value })
                  }
                  className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
                />
                <select
                  value={editingTask.assignedTo}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      assignedTo: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
                >
                  {users.map((user) => (
                    <option key={user}>{user}</option>
                  ))}
                </select>
                <button
                  onClick={handleSaveEdit}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingTask(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-start sm:items-center w-full justify-between">
                <span className="flex-1">
                  <span className="font-medium">{task.title}</span> <span className="text-gray-500">(Assigned to: {task.assignedTo})</span>
                </span>
                <div className="flex gap-2 mt-2 sm:mt-0">
                  <button
                    onClick={() => handleEditTask(task)}
                    className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoControl;