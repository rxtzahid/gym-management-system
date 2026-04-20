import React from 'react';
import { MdSearch, MdFilterList, MdClear } from 'react-icons/md';

const UserFilters = ({ onFilterChange, onSearch, onClear, filters = {} }) => {
  return (
    <div className="user-filters-container">
      <div className="filter-group">
        <div className="search-box">
          <MdSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or email..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-select">
          <MdFilterList className="filter-icon" />
          <select
            value={filters.role || ''}
            onChange={(e) => onFilterChange?.({ ...filters, role: e.target.value })}
            className="filter-dropdown"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="gym_owner">Gym Owner</option>
            <option value="member">Member</option>
            <option value="trainer">Trainer</option>
          </select>
        </div>

        <div className="filter-select">
          <select
            value={filters.status || ''}
            onChange={(e) => onFilterChange?.({ ...filters, status: e.target.value })}
            className="filter-dropdown"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button
          className="btn-clear"
          onClick={onClear}
          title="Clear filters"
        >
          <MdClear />
          Clear
        </button>
      </div>

      {Object.keys(filters).length > 0 && Object.values(filters).some((v) => v) && (
        <div className="active-filters">
          <span className="filter-label">Active filters:</span>
          {filters.role && (
            <span className="filter-badge">
              Role: {filters.role}
              <button
                onClick={() => onFilterChange?.({ ...filters, role: '' })}
                className="badge-close"
              >
                ×
              </button>
            </span>
          )}
          {filters.status && (
            <span className="filter-badge">
              Status: {filters.status}
              <button
                onClick={() => onFilterChange?.({ ...filters, status: '' })}
                className="badge-close"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default UserFilters;
