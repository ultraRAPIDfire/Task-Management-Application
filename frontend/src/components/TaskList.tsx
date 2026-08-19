import React from 'react';
import { Task } from '../types/task';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  searchQuery: string;
  filterStatus: string;
  onToggleStatus: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onOpenCreateModal: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  loading,
  searchQuery,
  filterStatus,
  onToggleStatus,
  onEdit,
  onDelete,
  onOpenCreateModal,
}) => {
  if (loading) {
    return <LoadingSkeleton />;
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        searchQuery={searchQuery}
        filterStatus={filterStatus}
        onOpenCreateModal={onOpenCreateModal}
      />
    );
  }

  return (
    <div className="task-list" id="task-list-container">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
