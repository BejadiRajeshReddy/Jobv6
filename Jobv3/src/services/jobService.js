// Job Service - Handles all job-related operations
const API_BASE_URL = 'http://localhost:8080/auth/api';

class JobService {
  // Get JWT token from localStorage
  getAuthToken() {
    const token = localStorage.getItem('jwtToken') || localStorage.getItem('X-AUTH-TOKEN') || localStorage.getItem('authToken');
    return token;
  }

  // Make authenticated API request
  async makeRequest(endpoint, method = 'GET', data = null) {
    const token = this.getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };

    const config = {
      method,
      headers,
      ...(data && { body: JSON.stringify(data) })
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }
      
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Get all jobs from MongoDB (for public display)
  async getAllJobs() {
    try {
      // Try to get from MongoDB first
      const response = await this.makeRequest('/getAllJobs', 'GET');
      if (response && response.result) {
        // Save to localStorage as backup
        localStorage.setItem('jobs', JSON.stringify(response.result));
        return response.result;
      }
      throw new Error('Invalid response format from API');
    } catch (error) {
      console.log('Falling back to localStorage for jobs:', error.message);
      // Fallback to localStorage
      return JSON.parse(localStorage.getItem('jobs') || '[]');
    }
  }

  // Get jobs for a specific recruiter
  async getRecruiterJobs(recruiterId) {
    try {
      const response = await this.makeRequest('/getJoblist', 'POST', { user_id: recruiterId });
      if (response && response.result) {
        return response.result;
      } else if (response && response.data) {
        return response.data;
      } else if (response && Array.isArray(response)) {
        return response;
      }
      throw new Error('Invalid response format from API');
    } catch (error) {
      console.log('Falling back to localStorage for recruiter jobs:', error.message);
      // Fallback to localStorage
      const allJobs = JSON.parse(localStorage.getItem('recruiterJobs') || '[]');
      return allJobs.filter(job => job.recruiterId === recruiterId);
    }
  }

  // Insert new job
  async insertJob(jobData) {
    try {
      const response = await this.makeRequest('/insertJob', 'POST', jobData);
      
      // Also save to localStorage as backup
      const allJobs = JSON.parse(localStorage.getItem('recruiterJobs') || '[]');
      allJobs.push({ ...jobData, id: response.id || Date.now().toString() });
      localStorage.setItem('recruiterJobs', JSON.stringify(allJobs));
      
      // Also save to public jobs
      const publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
      publicJobs.push({ ...jobData, id: response.id || Date.now().toString() });
      localStorage.setItem('jobs', JSON.stringify(publicJobs));
      
      return response;
    } catch (error) {
      console.log('Falling back to localStorage for job insertion:', error.message);
      // Fallback to localStorage only
      const newJob = { ...jobData, id: Date.now().toString() };
      
      const allJobs = JSON.parse(localStorage.getItem('recruiterJobs') || '[]');
      allJobs.push(newJob);
      localStorage.setItem('recruiterJobs', JSON.stringify(allJobs));
      
      const publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
      publicJobs.push(newJob);
      localStorage.setItem('jobs', JSON.stringify(publicJobs));
      
      return newJob;
    }
  }

  // Update existing job
  async updateJob(jobData) {
    try {
      const response = await this.makeRequest('/updateJob', 'POST', jobData);
      
      // Update localStorage as well
      this.updateJobInLocalStorage(jobData);
      
      return response;
    } catch (error) {
      console.log('Falling back to localStorage for job update:', error.message);
      // Fallback to localStorage only
      this.updateJobInLocalStorage(jobData);
      return jobData;
    }
  }

  // Update job in localStorage
  updateJobInLocalStorage(jobData) {
    // Update in recruiterJobs
    const recruiterJobs = JSON.parse(localStorage.getItem('recruiterJobs') || '[]');
    const jobIndex = recruiterJobs.findIndex(job => job.id === jobData.id);
    if (jobIndex !== -1) {
      recruiterJobs[jobIndex] = { ...recruiterJobs[jobIndex], ...jobData };
      localStorage.setItem('recruiterJobs', JSON.stringify(recruiterJobs));
    }

    // Update in public jobs
    const publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    const publicJobIndex = publicJobs.findIndex(job => job.id === jobData.id);
    if (publicJobIndex !== -1) {
      publicJobs[publicJobIndex] = { ...publicJobs[publicJobIndex], ...jobData };
      localStorage.setItem('jobs', JSON.stringify(publicJobs));
    }
  }

  // Delete job
  async deleteJob(jobId) {
    try {
      // Try to delete from MongoDB
      await this.makeRequest('/deleteJob', 'POST', { jobId });
    } catch (error) {
      console.log('Could not delete from MongoDB, removing from localStorage only:', error.message);
    }
    
    // Remove from localStorage
    const recruiterJobs = JSON.parse(localStorage.getItem('recruiterJobs') || '[]');
    const updatedRecruiterJobs = recruiterJobs.filter(job => job.id !== jobId);
    localStorage.setItem('recruiterJobs', JSON.stringify(updatedRecruiterJobs));
    
    const publicJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    const updatedPublicJobs = publicJobs.filter(job => job.id !== jobId);
    localStorage.setItem('jobs', JSON.stringify(updatedPublicJobs));
  }

  // Test API connection
  async testConnection() {
    try {
      const response = await fetch(`${API_BASE_URL}/testApi`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

export default new JobService();
