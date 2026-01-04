import { useNavigate } from 'react-router-dom';
import './StudentCard.css';

/**
 * StudentCard Component - Displays student information as a clickable card
 * @param {Object} student - Student object with id, firstName, lastName, course, startYear, etc.
 */
const StudentCard = ({ student, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/students/${student.id}`);
    }
  };

  // Calculate graduation year (assuming 4-year program)
  // Convert startYear to number if it's a string
  const startYearNum = student.startYear ? Number(student.startYear) : null;
  const graduationYear = startYearNum ? startYearNum + 4 : null;

  return (
    <div className="student-card" onClick={handleClick}>
      <div className="student-card-content">
        <div className="student-card-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        
        <div className="student-card-info">
          <h4 className="student-card-name">
            {student.firstName} {student.lastName}
          </h4>
          
          <div className="student-card-details">
            <div className="student-card-detail">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
              <span className="student-card-detail-text">{student.course || 'N/A'}</span>
            </div>
            
            {student.country && (
              <div className="student-card-detail">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="10" r="3"></circle>
                  <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"></path>
                </svg>
                <span className="student-card-detail-text">{student.country}</span>
              </div>
            )}
          </div>
          
          {graduationYear && (
            <div className="student-card-badge">
              Class of {graduationYear}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;

