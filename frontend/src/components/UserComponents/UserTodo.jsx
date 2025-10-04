import React, { useState } from "react";

// Dummy data for demonstration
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

const categories = ["Home", "Personal", "Office", "Other"];
const statuses = ["Pending", "In Progress", "Completed"];
const priorities = ["Low", "Medium", "High"];
const currentUser = "User A"; // Simulate logged-in user

const UserTodo = () => {
	const [tasks, setTasks] = useState(initialTasks.filter(task => task.assignedTo === currentUser));
	const [newTask, setNewTask] = useState({
		text: "",
		due: "",
		category: categories[0],
		status: statuses[0],
		priority: priorities[1],
	});
	const [editingTask, setEditingTask] = useState(null);

	// Add a new task for the user
	const handleAddTask = () => {
		if (!newTask.text.trim() || !newTask.due) return;
		setTasks([
			...tasks,
			{
				id: Date.now(),
				...newTask,
				assignedTo: currentUser,
			},
		]);
		setNewTask({
			text: "",
			due: "",
			category: categories[0],
			status: statuses[0],
			priority: priorities[1],
		});
	};

	// Delete a task
	const handleDeleteTask = (id) => {
		setTasks(tasks.filter((task) => task.id !== id));
	};

	// Start editing a task
	const handleEditTask = (task) => {
		setEditingTask({ ...task });
	};

	// Save edited task
	const handleSaveEdit = () => {
		setTasks(
			tasks.map((task) =>
				task.id === editingTask.id ? { ...editingTask } : task
			)
		);
		setEditingTask(null);
	};

	// Mark a task as completed
	const handleMarkCompleted = (id) => {
		setTasks(tasks.map(task =>
			task.id === id ? { ...task, status: "Completed" } : task
		));
	};

	return (
		<div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
			<h2 className="text-2xl font-bold mb-4 text-blue-700">My Tasks</h2>
			<div className="mb-6">
				<span className="font-semibold">Logged in as:</span> <span className="text-blue-600">{currentUser}</span>
			</div>

			<h3 className="text-lg font-semibold mb-2 text-blue-600">Add New Task</h3>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
				<input
					type="text"
					placeholder="To-do text"
					value={newTask.text}
					onChange={(e) => setNewTask({ ...newTask, text: e.target.value })}
					className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
				/>
				<input
					type="datetime-local"
					value={newTask.due}
					onChange={(e) => setNewTask({ ...newTask, due: e.target.value })}
					className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
				/>
				<select
					value={newTask.category}
					onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
					className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
				>
					{categories.map((cat) => (
						<option key={cat}>{cat}</option>
					))}
				</select>
				<select
					value={newTask.status}
					onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
					className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
				>
					{statuses.map((status) => (
						<option key={status}>{status}</option>
					))}
				</select>
				<select
					value={newTask.priority}
					onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
					className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
				>
					{priorities.map((priority) => (
						<option key={priority}>{priority}</option>
					))}
				</select>
				<button
					onClick={handleAddTask}
					className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full sm:w-auto"
				>
					Add
				</button>
			</div>

			<h3 className="text-lg font-semibold mb-2 text-blue-600">Your Task List</h3>
			<ul>
				{tasks.map((task) => (
					<li
						key={task.id}
						className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 rounded p-3 mb-3 shadow-sm"
					>
						{editingTask && editingTask.id === task.id ? (
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
								<input
									type="text"
									value={editingTask.text}
									onChange={(e) =>
										setEditingTask({ ...editingTask, text: e.target.value })
									}
									className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
								/>
								<input
									type="datetime-local"
									value={editingTask.due}
									onChange={(e) =>
										setEditingTask({ ...editingTask, due: e.target.value })
									}
									className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
								/>
								<select
									value={editingTask.category}
									onChange={(e) =>
										setEditingTask({ ...editingTask, category: e.target.value })
									}
									className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
								>
									{categories.map((cat) => (
										<option key={cat}>{cat}</option>
									))}
								</select>
								<select
									value={editingTask.status}
									onChange={(e) =>
										setEditingTask({ ...editingTask, status: e.target.value })
									}
									className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
								>
									{statuses.map((status) => (
										<option key={status}>{status}</option>
									))}
								</select>
								<select
									value={editingTask.priority}
									onChange={(e) =>
										setEditingTask({ ...editingTask, priority: e.target.value })
									}
									className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
								>
									{priorities.map((priority) => (
										<option key={priority}>{priority}</option>
									))}
								</select>
								<div className="flex gap-2 col-span-full">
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
							</div>
						) : (
							<div className="flex flex-col sm:flex-row items-start sm:items-center w-full justify-between gap-2">
								<div className="flex-1">
									<div className="font-medium text-lg">{task.text}</div>
									<div className="text-sm text-gray-500">Due: {task.due ? new Date(task.due).toLocaleString() : "-"}</div>
									<div className="text-sm text-gray-500">Category: {task.category} | Status: {task.status} | Priority: {task.priority}</div>
								</div>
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
									{task.status !== "Completed" && (
										<button
											onClick={() => handleMarkCompleted(task.id)}
											className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
										>
											Mark Completed
										</button>
									)}
								</div>
							</div>
						)}
					</li>
				))}
			</ul>
		</div>
	);
};

export default UserTodo;
