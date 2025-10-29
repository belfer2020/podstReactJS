import React from 'react';

export default function TaskCard({ task, onToggle, onDelete, onEdit }) {
  if (!task) return null;

  const { id, title, description, done } = task;

  return (
    <article className={`task-card ${done ? 'done' : ''}`} data-id={id}>
      <header className="task-card-header">
        <h3 className="task-title">{title}</h3>
        <div className="task-actions">
          <button
            type="button"
            onClick={() => onToggle?.(id)}
            aria-label="Toggle done"
          >
            {done ? 'Cofnij' : 'Zrobione'}
          </button>
          <button
            type="button"
            onClick={() => onEdit?.(task)}
            aria-label="Edit task"
          >
            Edytuj
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(id)}
            aria-label="Delete task"
          >
            Usuń
          </button>
        </div>
      </header>
      {description && <p className="task-desc">{description}</p>}
    </article>
  );
}