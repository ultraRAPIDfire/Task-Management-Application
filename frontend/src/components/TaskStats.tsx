import React from 'react';
import { Layers, CheckCircle2, Clock } from 'lucide-react';

interface TaskStatsProps {
  totalCount: number;
  completedCount: number;
  incompleteCount: number;
}

export const TaskStats: React.FC<TaskStatsProps> = ({
  totalCount,
  completedCount,
  incompleteCount,
}) => {
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon-wrapper stat-total">
          <Layers size={20} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value" id="stat-total-count">{totalCount}</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrapper stat-pending">
          <Clock size={20} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Incomplete</span>
          <span className="stat-value" id="stat-incomplete-count">{incompleteCount}</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrapper stat-completed">
          <CheckCircle2 size={20} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Completed</span>
          <span className="stat-value" id="stat-completed-count">{completedCount}</span>
        </div>
        {totalCount > 0 && (
          <div className="stat-badge">{completionPercentage}% done</div>
        )}
      </div>
    </div>
  );
};
