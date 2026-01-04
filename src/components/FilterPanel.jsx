import { useState, useEffect } from 'react';
import Input from './Input';
import './FilterPanel.css';

/**
 * FilterPanel Component - Sidebar with filters for exploring students
 * @param {Object} filters - Current filter values
 * @param {Function} onFilterChange - Callback function when filters change
 * @param {Function} onClearFilters - Callback function to clear all filters
 * @param {boolean} hasActiveFilters - Whether any filters are active
 */
const FilterPanel = ({ filters, onFilterChange, onClearFilters, hasActiveFilters = false }) => {
  const [localFilters, setLocalFilters] = useState(filters || {});

  // Sync local filters when props change
  useEffect(() => {
    setLocalFilters(filters || {});
  }, [filters]);

  const handleChange = (field, value) => {
    const newFilters = {
      ...localFilters,
      [field]: value || undefined, // Remove empty strings
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleClear = () => {
    const clearedFilters = {};
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  return (
    <div className="filter-panel">
      <div className="filter-panel-header">
        <div className="filter-panel-title-group">
          <svg className="filter-panel-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
          <h4 className="filter-panel-title">Filters</h4>
        </div>
        {hasActiveFilters && (
          <button className="filter-panel-clear" onClick={handleClear}>
            Clear all
          </button>
        )}
      </div>
      <div className="filter-panel-body">
        <Input
          label="First Name"
          value={localFilters.firstName || ''}
          onChange={(value) => handleChange('firstName', value)}
          placeholder="Search by first name"
        />
        
        <Input
          label="Last Name"
          value={localFilters.lastName || ''}
          onChange={(value) => handleChange('lastName', value)}
          placeholder="Search by last name"
        />
        
        <Input
          label="Course"
          value={localFilters.course || ''}
          onChange={(value) => handleChange('course', value)}
          placeholder="Filter by course"
        />
        
        <Input
          label="Start Year"
          type="number"
          value={localFilters.startYear || ''}
          onChange={(value) => handleChange('startYear', value)}
          placeholder="Filter by start year"
        />
        
        <Input
          label="Country"
          value={localFilters.country || ''}
          onChange={(value) => handleChange('country', value)}
          placeholder="Filter by country"
        />
        
        <Input
          label="Ethnicity"
          value={localFilters.ethnicity || ''}
          onChange={(value) => handleChange('ethnicity', value)}
          placeholder="Filter by ethnicity"
        />
        
        <Input
          label="Gender"
          value={localFilters.gender || ''}
          onChange={(value) => handleChange('gender', value)}
          placeholder="Filter by gender"
        />
      </div>
    </div>
  );
};

export default FilterPanel;

