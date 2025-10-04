import React, { useState } from 'react';
import './App.css';
import TodoControl from './components/AdminCompnents/TodoControl';
import AdminReport from './components/AdminCompnents/AdminReport';
import UserTodo from './components/UserComponents/UserTodo';
import StatusPage from './components/UserComponents/StatusPage';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AllTodos from './components/UserComponents/AllTodos';
import TodayTodos from './components/UserComponents/TodayTodos';
import ArchiveTodos from './components/UserComponents/ArchiveTodos';
import ProtectedComponent from './components/ProtectedComponent';
import DashBoardLayout from './components/DashBoardLayout';

function App() {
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
  // Simulate user role and all users
  const currentUser = "User A";
  const isAdmin = currentUser === "admin";
  const allUsers = ["User A", "User B", "admin"];
  // Simulate all tasks for admin
  const [allTasks, setAllTasks] = useState([
    ...initialTasks,
    {
      id: 3,
      text: "Call supplier",
      due: "2025-10-13T09:00",
      category: "Office",
      status: "Pending",
      priority: "Low",
      assignedTo: "User B",
      createdAt: "2025-10-07T10:00",
    },
    {
      id: 4,
      text: "Review PR",
      due: "2025-10-14T15:00",
      category: "Office",
      status: "Completed",
      priority: "High",
      assignedTo: "User A",
      createdAt: "2025-10-04T12:00",
    },
    // Add more tasks with createdAt for demo
  ]);
  const [tasks, setTasks] = useState(initialTasks.filter(task => task.assignedTo === currentUser));
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = (newTask) => {
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        ...newTask,
        assignedTo: currentUser,
      },
    ]);
  };
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const handleEditTask = (task) => {
    setEditingTask({ ...task });
  };
  const handleSaveEdit = (editedTask) => {
    setTasks(tasks.map((task) => (task.id === editedTask.id ? { ...editedTask } : task)));
    setEditingTask(null);
  };
  const handleMarkCompleted = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: "Completed" } : task
    ));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <DashBoardLayout>
            <ProtectedComponent>
              <UserTodo tasks={tasks} onAdd={handleAddTask} onEdit={handleEditTask} onDelete={handleDeleteTask} onSaveEdit={handleSaveEdit} onMarkCompleted={handleMarkCompleted} editingTask={editingTask} setEditingTask={setEditingTask} />
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/all-todos" element={
          <DashBoardLayout>
            <ProtectedComponent>
              <AllTodos tasks={tasks.filter(t => t.status !== 'Completed')} onEdit={handleEditTask} onDelete={handleDeleteTask} onMarkCompleted={handleMarkCompleted} />
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/today-todos" element={
          <DashBoardLayout>
            <ProtectedComponent>
              <TodayTodos tasks={tasks} onEdit={handleEditTask} onDelete={handleDeleteTask} onMarkCompleted={handleMarkCompleted} />
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/archive" element={
          <DashBoardLayout>
            <ProtectedComponent>
              <ArchiveTodos tasks={tasks} />
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/admin" element={
          <DashBoardLayout>
            <ProtectedComponent>
              {isAdmin ? <TodoControl allTasks={allTasks} /> : <Navigate to="/" replace />}
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/admin-report" element={
          <DashBoardLayout>
            <ProtectedComponent>
              {isAdmin ? <AdminReport allTasks={allTasks} allUsers={allUsers} /> : <Navigate to="/" replace />}
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="/status" element={
          <DashBoardLayout>
            <ProtectedComponent>
              <StatusPage />
            </ProtectedComponent>
          </DashBoardLayout>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App
