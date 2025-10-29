import React from 'react';
import TaskCard from './TaskCard_old';

export default function TaskView({ task, onToggle, onDelete, onEdit, className = '' }) {
  if (!task) return null;

  const safeTask = {
    id: task.id ?? null,
    title: task.title ?? 'Bez tytułu',
    description: task.description ?? '',
    done: Boolean(task.done),
    ...task,
  };

  return (
    <div className={`task-view ${className}`}>
      <TaskCard
        task={safeTask}
        onToggle={onToggle}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </div>
  );
}
