import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import studentService from '../services/studentService';
import Input from '../components/Input';
import Button from '../components/Button';
import './Register.css';

/**
 * Register Page - Form to register a new student
 */
const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    studentEmail: '',
    startYear: '',
    course: '',
    country: '',
    ethnicity: '',
    gender: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.studentEmail.trim()) {
      newErrors.studentEmail = 'Email is required';
    } else if (!formData.studentEmail.includes('@')) {
      newErrors.studentEmail = 'Please enter a valid email';
    }
    if (!formData.startYear) {
      newErrors.startYear = 'Start year is required';
    }
    if (!formData.course.trim()) {
      newErrors.course = 'Course is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Prepare data - only include non-empty optional fields
      const studentData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        studentEmail: formData.studentEmail,
        startYear: formData.startYear,
        course: formData.course,
      };

      // Add optional fields only if they have values
      if (formData.country) studentData.country = formData.country;
      if (formData.ethnicity) studentData.ethnicity = formData.ethnicity;
      if (formData.gender) studentData.gender = formData.gender;

      await studentService.createStudent(studentData);
      
      // Show success state
      setIsSubmitted(true);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Failed to register student. Please try again.';
      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="register-success">
        <div className="register-success-content">
          <div className="register-success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h2 className="register-success-title">Profile Created!</h2>
          <p className="register-success-description">
            Your student profile has been successfully created. You can now browse and connect with other students.
          </p>
          <div className="register-success-buttons">
            <Button variant="primary" onClick={() => navigate('/explore')}>
              Explore Students
            </Button>
            <Button variant="outline" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h1 className="register-title">Create Your Profile</h1>
          <p className="register-subtitle">
            Join the Augustana Hub community and connect with fellow students
          </p>
        </div>
        
        <div className="register-form-container">
          <form onSubmit={handleSubmit} className="register-form">
            {/* Required Fields */}
            <div className="register-form-section">
              <h4 className="register-form-section-title">Basic Information</h4>
              
              <div className="register-form-row">
                <Input
                  label="First Name"
                  value={formData.firstName}
                  onChange={(value) => handleChange('firstName', value)}
                  placeholder="Enter your first name"
                  required
                  error={errors.firstName}
                />
                
                <Input
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(value) => handleChange('lastName', value)}
                  placeholder="Enter your last name"
                  required
                  error={errors.lastName}
                />
              </div>
              
              <div className="register-form-field">
                <Input
                  label="Student Email"
                  type="email"
                  value={formData.studentEmail}
                  onChange={(value) => handleChange('studentEmail', value)}
                  placeholder="your.email@augustana.edu"
                  required
                  error={errors.studentEmail}
                />
              </div>
              
              <div className="register-form-row">
                <Input
                  label="Start Year"
                  type="number"
                  value={formData.startYear}
                  onChange={(value) => handleChange('startYear', value)}
                  placeholder="e.g., 2024"
                  required
                  error={errors.startYear}
                />
                
                <Input
                  label="Course"
                  value={formData.course}
                  onChange={(value) => handleChange('course', value)}
                  placeholder="Enter your course"
                  required
                  error={errors.course}
                />
              </div>
            </div>
            
            {/* Optional Fields */}
            <div className="register-form-section">
              <h4 className="register-form-section-title">Additional Information (Optional)</h4>
              <p className="register-form-section-description">
                Help others discover you by sharing more about your background
              </p>
              
              <div className="register-form-optional">
                <Input
                  label="Country"
                  value={formData.country}
                  onChange={(value) => handleChange('country', value)}
                  placeholder="Enter your country"
                />
                
                <Input
                  label="Ethnicity"
                  value={formData.ethnicity}
                  onChange={(value) => handleChange('ethnicity', value)}
                  placeholder="Enter your ethnicity"
                />
                
                <Input
                  label="Gender"
                  value={formData.gender}
                  onChange={(value) => handleChange('gender', value)}
                  placeholder="Enter your gender"
                />
              </div>
            </div>
            
            {errors.submit && (
              <div className="register-error-message">
                {errors.submit}
              </div>
            )}
            
            {/* Submit */}
            <div className="register-form-submit">
              <Button type="submit" variant="primary" size="lg" className="register-submit-button" disabled={isSubmitting}>
                {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

