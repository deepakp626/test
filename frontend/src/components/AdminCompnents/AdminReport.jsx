import React, { useMemo } from "react";
// For chart, use a simple library like chart.js or recharts, but here we'll use a placeholder div for the pie chart

const AdminReport = ({ allTasks, allUsers }) => {
  // Total no. of tasks
  const totalTasks = allTasks.length;
  // Total no. of users
  const totalUsers = allUsers.length;

  // Tasks per user for last 7 days
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 6);
  const last7DaysTasks = allTasks.filter(task => {
    if (!task.createdAt) return false;
    const created = new Date(task.createdAt);
    return created >= sevenDaysAgo && created <= now;
  });
  const tasksPerUser = allUsers.map(user =>
    last7DaysTasks.filter(task => task.assignedTo === user).length
  );
  const avgTasksPerUser =
    tasksPerUser.length > 0
      ? (tasksPerUser.reduce((a, b) => a + b, 0) / tasksPerUser.length).toFixed(2)
      : 0;

  // Pie chart data for status
  const statusCounts = useMemo(() => {
    const counts = { Pending: 0, "In Progress": 0, Completed: 0 };
    allTasks.forEach(task => {
      counts[task.status] = (counts[task.status] || 0) + 1;
    });
    return counts;
  }, [allTasks]);

  // Entries in last 7 days vs previous 7 days
  const prev7DaysAgo = new Date(sevenDaysAgo);
  prev7DaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const prev7DaysTasks = allTasks.filter(task => {
    if (!task.createdAt) return false;
    const created = new Date(task.createdAt);
    return created >= prev7DaysAgo && created < sevenDaysAgo;
  });

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Admin Report</h2>
      <div className="mb-4">Total Tasks: <span className="font-semibold">{totalTasks}</span></div>
      <div className="mb-4">Total Users: <span className="font-semibold">{totalUsers}</span></div>
      <div className="mb-4">Average Tasks per User (last 7 days): <span className="font-semibold">{avgTasksPerUser}</span></div>
      <div className="mb-4">
        <div className="font-semibold mb-2">Task Status Distribution (Pie Chart):</div>
        {/* Replace this with a real chart in production */}
        <div className="flex gap-4 justify-center">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div key={status} className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full" style={{ background: status === 'Completed' ? '#22c55e' : status === 'Pending' ? '#facc15' : '#3b82f6' }}></div>
              <span className="text-xs mt-1">{status}: {count}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <div className="font-semibold mb-2">Entries Added</div>
        <div>Last 7 days (including today): <span className="font-semibold">{last7DaysTasks.length}</span></div>
        <div>Previous 7 days: <span className="font-semibold">{prev7DaysTasks.length}</span></div>
      </div>
    </div>
  );
};

export default AdminReport;
