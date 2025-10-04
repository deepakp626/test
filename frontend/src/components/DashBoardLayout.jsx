import React from "react";
import { Link } from "react-router-dom";

const DashBoardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-700 text-white px-6 py-4 flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/all-todos" className="hover:underline">All Todos</Link>
        <Link to="/today-todos" className="hover:underline">Today's Todos</Link>
        <Link to="/archive" className="hover:underline">Archive</Link>
        <Link to="/status" className="hover:underline">Status</Link>
        <Link to="/admin" className="hover:underline">Admin</Link>
      </nav>
      <main className="p-4">
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
