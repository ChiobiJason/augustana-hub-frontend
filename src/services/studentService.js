import axios from 'axios';

// Get API base URL from environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Student Service - Centralized API calls for student operations
 */
const studentService = {
  /**
   * Fetch all students with optional query parameters for filtering
   * @param {Object} filters - Filter parameters (firstName, lastName, course, startYear, country, ethnicity, gender)
   * @returns {Promise} Axios response with students array
   */
  getStudents: async (filters = {}) => {
    try {
      const response = await apiClient.get('/students', {
      params: filters,
    });
    return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Fetch a single student by ID
   * @param {number|string} id - Student ID
   * @returns {Promise} Axios response with student object
   */
  getStudentById: async (id) => {
    try {
      const response = await apiClient.get(`/students/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new student
   * @param {Object} studentData - Student data object
   * @returns {Promise} Axios response with created student
   */
  createStudent: async (studentData) => {
    try {
      const response = await apiClient.post('/students', studentData);
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default studentService;

