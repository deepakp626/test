import React from "react";

// Dummy data for demonstration (should match UserTodo)
const initialTasks = [
  {
    id: 1,
    text: "Buy groceries",
    due: "2025-10-10T18:00",
    category: "Home",
    status: "Pending",
    priority: "Medium",
    assignedTo: "User A",
  },
  {
    id: 2,
    text: "Finish project report",
    due: "2025-10-12T12:00",
    category: "Office",
    status: "In Progress",
    priority: "High",
    assignedTo: "User A",
  },
];
const currentUser = "User A";

const StatusPage = () => {
  // Filter tasks for the current user
  const userTasks = initialTasks.filter(task => task.assignedTo === currentUser);
  const pendingCount = userTasks.filter(task => task.status === "Pending").length;
  const inProgressCount = userTasks.filter(task => task.status === "In Progress").length;
  const completedCount = userTasks.filter(task => task.status === "Completed").length;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8 text-center">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Status Page</h2>
      <p className="text-gray-700 mb-4">
        Here you can view the current status of your to-do tasks.
      </p>
      <div className="flex flex-col gap-4 items-center">
        <div className="bg-yellow-100 text-yellow-800 rounded p-4 w-full max-w-xs flex justify-between">
          <span className="font-semibold">Pending</span>
          <span>{pendingCount}</span>
        </div>
        <div className="bg-blue-100 text-blue-800 rounded p-4 w-full max-w-xs flex justify-between">
          <span className="font-semibold">In Progress</span>
          <span>{inProgressCount}</span>
        </div>
        <div className="bg-green-100 text-green-800 rounded p-4 w-full max-w-xs flex justify-between">
          <span className="font-semibold">Completed</span>
          <span>{completedCount}</span>
        </div>
      </div>
    </div>
  );
};

export default StatusPage;
