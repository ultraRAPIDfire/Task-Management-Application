import React from 'react';
import { CheckSquare, Plus } from 'lucide-react';

interface HeaderProps {
  onOpenCreateModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCreateModal }) => {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="brand">
          <div className="brand-icon-wrapper">
            <CheckSquare className="brand-icon" size={26} />
          </div>
          <div className="brand-text">
            <h1 className="brand-title">
              Task<span>Flow</span>
            </h1>
            <p className="brand-subtitle">Streamlined Task Management</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            id="btn-new-task"
            className="btn btn-primary"
            onClick={onOpenCreateModal}
          >
            <Plus size={18} />
            <span>Add Task</span>
          </button>
        </div>
      </div>
    </header>
  );
};
