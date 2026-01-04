import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import studentService from '../services/studentService';
import Button from '../components/Button';
import './StudentDetail.css';

/**
 * StudentDetail Page - Display detailed information about a specific student
 */
const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await studentService.getStudentById(id);
        // Handle different response structures
        let studentData = response.data?.data || response.data || response;
        
        // If the response is an array, get the first element
        if (Array.isArray(studentData)) {
          studentData = studentData[0] || studentData;
        }
        
        console.log('Fetched student data:', studentData); // Debug log
        setStudent(studentData);
      } catch (err) {
        console.error('Error fetching student:', err); // Debug log
        setError(
          err.response?.status === 404
            ? 'Student not found.'
            : err.response?.data?.message || 'Failed to fetch student details. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudent();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="student-detail-page">
        <div className="student-detail-loading">Loading student details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-detail-page">
        <div className="student-detail-error">
          <h2 className="student-detail-error-title">Error Loading Student</h2>
          <p>{error}</p>
          <Button onClick={() => navigate('/explore')}>Back to Explore</Button>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="student-detail-page">
        <div className="student-detail-error">
          <h2 className="student-detail-error-title">Student not found</h2>
          <Button onClick={() => navigate('/explore')}>Back to Explore</Button>
        </div>
      </div>
    );
  }

  // Calculate graduation year (assuming 4-year program)
  // Convert startYear to number if it's a string
  const startYearNum = student.startYear ? Number(student.startYear) : null;
  const graduationYear = startYearNum ? startYearNum + 4 : null;

  return (
    <div className="student-detail-page">
      <div className="student-detail-container">
        {/* Back Button */}
        <button
          onClick={() => navigate('/explore')}
          className="student-detail-back"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Explore
        </button>
        
        {/* Profile Card */}
        <div className="student-detail-card">
          {/* Header */}
          <div className="student-detail-header">
            <div className="student-detail-header-content">
              <div className="student-detail-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="student-detail-header-info">
                <h1 className="student-detail-name">
                  {student.firstName} {student.lastName}
                </h1>
                <div className="student-detail-header-badges">
                  {student.course && (
                    <div className="student-detail-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                      </svg>
                      <span>{student.course}</span>
                    </div>
                  )}
                  {graduationYear && (
                    <div className="student-detail-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span>Class of {graduationYear}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="student-detail-body">
            <div className="student-detail-grid">
              {/* Contact Information */}
              {(student.studentEmail || student.email) && (
                <div className="student-detail-section">
                  <h3 className="student-detail-section-title">Contact Information</h3>
                  <div className="student-detail-info-list">
                    <div className="student-detail-info-item">
                      <div className="student-detail-info-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                      </div>
                      <div className="student-detail-info-content">
                        <p className="student-detail-info-label">Email</p>
                        <a 
                          href={`mailto:${student.studentEmail || student.email}`}
                          className="student-detail-info-value student-detail-link"
                        >
                          {student.studentEmail || student.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Academic Information */}
              <div className="student-detail-section">
                <h3 className="student-detail-section-title">Academic Information</h3>
                <div className="student-detail-info-list">
                  {(student.course || student.program) && (
                    <div className="student-detail-info-item">
                      <div className="student-detail-info-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                        </svg>
                      </div>
                      <div className="student-detail-info-content">
                        <p className="student-detail-info-label">Course</p>
                        <p className="student-detail-info-value">{student.course || student.program}</p>
                      </div>
                    </div>
                  )}
                  
                  {startYearNum && (
                    <div className="student-detail-info-item">
                      <div className="student-detail-info-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                      </div>
                      <div className="student-detail-info-content">
                        <p className="student-detail-info-label">Start Year</p>
                        <p className="student-detail-info-value">{startYearNum}</p>
                      </div>
                    </div>
                  )}
                  
                  {graduationYear && (
                    <div className="student-detail-info-item">
                      <div className="student-detail-info-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                          <line x1="16" y1="13" x2="8" y2="13"></line>
                          <line x1="16" y1="17" x2="8" y2="17"></line>
                          <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                      </div>
                      <div className="student-detail-info-content">
                        <p className="student-detail-info-label">Expected Graduation</p>
                        <p className="student-detail-info-value">{graduationYear}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Additional Information */}
            {(student.country || student.ethnicity || student.gender) && (
              <div className="student-detail-section student-detail-section-border">
                <h3 className="student-detail-section-title">Background</h3>
                <div className="student-detail-background-grid">
                  {student.country && (
                    <div className="student-detail-background-item">
                      <div className="student-detail-background-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="10" r="3"></circle>
                          <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="student-detail-background-label">Country</p>
                        <p className="student-detail-background-value">{student.country}</p>
                      </div>
                    </div>
                  )}
                  
                  {student.ethnicity && (
                    <div className="student-detail-background-item">
                      <div className="student-detail-background-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="2" y1="12" x2="22" y2="12"></line>
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="student-detail-background-label">Ethnicity</p>
                        <p className="student-detail-background-value">{student.ethnicity}</p>
                      </div>
                    </div>
                  )}
                  
                  {student.gender && (
                    <div className="student-detail-background-item">
                      <div className="student-detail-background-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </div>
                      <div>
                        <p className="student-detail-background-label">Gender</p>
                        <p className="student-detail-background-value">{student.gender}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Actions */}
        {(student.studentEmail || student.email) && (
          <div className="student-detail-actions">
            <Button variant="primary" onClick={() => window.location.href = `mailto:${student.studentEmail || student.email}`}>
              Send Email
            </Button>
            <Button variant="outline" onClick={() => navigate('/explore')}>
              Back to Explore
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDetail;

