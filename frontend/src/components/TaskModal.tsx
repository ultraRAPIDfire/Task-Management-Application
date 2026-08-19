import React, { useState, useEffect } from 'react';
import { X, Check, AlertCircle } from 'lucide-react';
import { Task, CreateTaskInput, UpdateTaskInput } from '../types/task';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateTaskInput | UpdateTaskInput) => Promise<void>;
  taskToEdit?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  taskToEdit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditing = Boolean(taskToEdit);

  // Sync modal state when opening or when taskToEdit changes
  useEffect(() => {
    if (isOpen) {
      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description || '');
      } else {
        setTitle('');
        setDescription('');
      }
      setError(null);
    }
  }, [isOpen, taskToEdit]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Task title is required.');
      return;
    }

    if (trimmedTitle.length > 255) {
      setError('Task title must be 255 characters or less.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await onSave({
        title: trimmedTitle,
        description: description.trim() ? description.trim() : undefined,
      });
      onClose();
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.message ||
        'Failed to save task. Please try again.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {isEditing ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            id="btn-close-modal"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="modal-form">
          {error && (
            <div className="form-error-banner" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="task-title-input" className="form-label">
              Title <span className="required-star">*</span>
            </label>
            <input
              id="task-title-input"
              type="text"
              className={`form-input ${error && !title.trim() ? 'input-error' : ''}`}
              placeholder="e.g., Complete quarterly review"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              maxLength={255}
              autoFocus
              required
            />
            <div className="form-helper-row">
              <span className="form-helper">Clear and descriptive title</span>
              <span className="char-counter">{title.length}/255</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-description-input" className="form-label">
              Description <span className="optional-tag">(Optional)</span>
            </label>
            <textarea
              id="task-description-input"
              className="form-textarea"
              rows={4}
              placeholder="Add additional context, notes, or details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={2000}
            />
            <div className="form-helper-row">
              <span className="form-helper">Optional details about this task</span>
              <span className="char-counter">{description.length}/2000</span>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              id="btn-cancel-modal"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="btn-save-task"
              className="btn btn-primary"
              disabled={isSubmitting || !title.trim()}
            >
              {isSubmitting ? (
                <span className="loading-spinner-sm" />
              ) : (
                <Check size={18} />
              )}
              <span>{isEditing ? 'Save Changes' : 'Create Task'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
