import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import studentService from '../services/studentService';
import StudentCard from '../components/StudentCard';
import FilterPanel from '../components/FilterPanel';
import './Explore.css';

/**
 * Explore Page - Display all students with filtering capabilities
 */
const Explore = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(() => {
    // Initialize filters from URL params
    const params = {};
    const filterKeys = ['firstName', 'lastName', 'course', 'startYear', 'country', 'ethnicity', 'gender'];
    filterKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value) params[key] = value;
    });
    return params;
  });

  // Fetch students when filters change
  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await studentService.getStudents(filters);
        setStudents(response.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch students. Please try again.');
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [filters]);

  // Update URL params when filters change
  useEffect(() => {
    const newParams = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        newParams.set(key, filters[key]);
      }
    });
    setSearchParams(newParams, { replace: true });
  }, [filters, setSearchParams]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== '');

  return (
    <div className="explore-page">
      <div className="explore-container">
        <div className="explore-layout">
          {/* Sidebar Filters */}
          <aside className="explore-sidebar">
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>
          
          {/* Main Content */}
          <main className="explore-main">
            <div className="explore-header">
              <h1 className="explore-title">Explore Students</h1>
              <p className="explore-subtitle">
                {loading 
                  ? 'Loading...' 
                  : `Showing ${students.length} ${students.length === 1 ? 'student' : 'students'}`}
              </p>
            </div>
            
            {loading && (
              <div className="explore-loading">Loading students...</div>
            )}

            {error && (
              <div className="explore-error">{error}</div>
            )}

            {!loading && !error && students.length > 0 && (
              <div className="explore-grid">
                {students.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onClick={() => navigate(`/students/${student.id}`)}
                  />
                ))}
              </div>
            )}

            {!loading && !error && students.length === 0 && (
              <div className="explore-empty">
                <p className="explore-empty-text">
                  No students found matching your criteria
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={handleClearFilters}
                    className="explore-empty-link"
                  >
                    Clear filters to see all students
                  </button>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Explore;

