import React from 'react';
import { ClipboardList, SearchX, Plus } from 'lucide-react';

interface EmptyStateProps {
  searchQuery: string;
  filterStatus: string;
  onOpenCreateModal: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  searchQuery,
  filterStatus,
  onOpenCreateModal,
}) => {
  const isFiltering = searchQuery.trim() !== '' || filterStatus !== 'all';

  return (
    <div className="empty-state-container" id="empty-state">
      <div className="empty-state-icon-wrapper">
        {isFiltering ? (
          <SearchX size={44} className="empty-icon" />
        ) : (
          <ClipboardList size={44} className="empty-icon" />
        )}
      </div>

      <h3 className="empty-state-title">
        {isFiltering ? 'No matching tasks found' : 'No tasks created yet'}
      </h3>

      <p className="empty-state-description">
        {isFiltering
          ? 'We couldn’t find any tasks matching your current search or filter criteria. Try adjusting your search terms or filter tabs.'
          : 'Stay organized, track your progress, and get things done. Add your first task below.'}
      </p>

      {!isFiltering && (
        <button
          id="btn-empty-add-task"
          className="btn btn-primary"
          onClick={onOpenCreateModal}
        >
          <Plus size={18} />
          <span>Create First Task</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;

