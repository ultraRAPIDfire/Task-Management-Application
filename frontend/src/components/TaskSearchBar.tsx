import React from 'react';
import { Search, X, ListFilter } from 'lucide-react';
import { FilterStatus } from '../types/task';

interface TaskSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: FilterStatus;
  onFilterChange: (status: FilterStatus) => void;
  totalMatches: number;
}

export const TaskSearchBar: React.FC<TaskSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterChange,
  totalMatches,
}) => {
  return (
    <div className="filter-controls-container">
      {/* Search Input Box */}
      <div className="search-box">
        <Search className="search-icon" size={18} />
        <input
          id="search-input"
          type="text"
          placeholder="Search tasks by name or description..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
          autoComplete="off"
        />
        {searchQuery && (
          <div className="search-addon-group">
            <span className="search-results-count" id="search-results-count">
              {totalMatches} {totalMatches === 1 ? 'match' : 'matches'}
            </span>
            <button
              id="btn-clear-search"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search input"
              title="Clear search"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs-wrapper">
        <div className="filter-label">
          <ListFilter size={16} />
          <span>Filter:</span>
        </div>
        <div className="filter-tabs" role="tablist">
          <button
            id="filter-tab-all"
            role="tab"
            aria-selected={filterStatus === 'all'}
            className={`filter-tab ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            All Tasks
          </button>
          <button
            id="filter-tab-incomplete"
            role="tab"
            aria-selected={filterStatus === 'incomplete'}
            className={`filter-tab ${filterStatus === 'incomplete' ? 'active' : ''}`}
            onClick={() => onFilterChange('incomplete')}
          >
            Incomplete
          </button>
          <button
            id="filter-tab-completed"
            role="tab"
            aria-selected={filterStatus === 'completed'}
            className={`filter-tab ${filterStatus === 'completed' ? 'active' : ''}`}
            onClick={() => onFilterChange('completed')}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
};
