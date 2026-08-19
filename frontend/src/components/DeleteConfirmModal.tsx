import React from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import { Task } from '../types/task';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onConfirm: (id: number) => Promise<void>;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  task,
  onClose,
  onConfirm,
}) => {
  const [isDeleting, setIsDeleting] = React.useState(false);

  if (!isOpen || !task) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm(task.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div
        className="modal-content modal-confirm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-icon-wrapper">
          <AlertTriangle size={32} className="warning-icon" />
        </div>

        <h3 id="delete-modal-title" className="confirm-title">
          Delete Task?
        </h3>

        <p className="confirm-message">
          Are you sure you want to delete <strong>"{task.title}"</strong>? This action cannot be undone.
        </p>

        <div className="modal-actions confirm-actions">
          <button
            type="button"
            id="btn-cancel-delete"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            id="btn-confirm-delete"
            className="btn btn-danger"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <span className="loading-spinner-sm" />
            ) : (
              <Trash2 size={18} />
            )}
            <span>Delete Task</span>
          </button>
        </div>
      </div>
    </div>
  );
};
