import React from 'react';
import { Check, Edit3, Trash2, Calendar } from 'lucide-react';
import { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggleStatus: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
}) => {
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  return (
    <article
      id={`task-item-${task.id}`}
      className={`task-card ${task.completed ? 'completed' : 'incomplete'}`}
    >
      <div className="task-card-body">
        {/* Toggle Complete Checkbox Button */}
        <button
          id={`btn-toggle-task-${task.id}`}
          className={`task-checkbox-btn ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggleStatus(task)}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? (
            <Check size={16} className="check-icon" />
          ) : (
            <span className="checkbox-empty-dot" />
          )}
        </button>

        {/* Task Content */}
        <div className="task-content-area">
          <div className="task-header-row">
            <h3 className={`task-title ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </h3>
            <span className={`status-badge ${task.completed ? 'badge-completed' : 'badge-incomplete'}`}>
              {task.completed ? 'Completed' : 'Incomplete'}
            </span>
          </div>

          {task.description && (
            <p className={`task-description ${task.completed ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}

          <div className="task-footer-meta">
            <span className="task-date">
              <Calendar size={13} />
              <span>Created {formatDate(task.createdAt)}</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="task-actions">
          <button
            id={`btn-edit-task-${task.id}`}
            className="action-btn edit-btn"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit task"
          >
            <Edit3 size={16} />
          </button>
          <button
            id={`btn-delete-task-${task.id}`}
            className="action-btn delete-btn"
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};
