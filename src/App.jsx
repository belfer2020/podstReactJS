import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import Layout from "./components/Layout";
import TaskList from "./components/TaskList";
import TaskView from "./components/TaskView";

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/range/all" replace />} />
            <Route path="/range/:rangeId" element={<TaskList />} />
            <Route path="/task/:taskId" element={<TaskView task={task} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
} />
            <Route path="*" element={<div>404</div>} />
          </Routes>
        </Layout>
      </ProgressProvider>
    </BrowserRouter>
  );
}
