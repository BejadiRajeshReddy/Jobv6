# Job Portal API Integration

## Overview
The RecruiterDashboard has been updated to integrate with the backend API for job posting functionality. The integration includes both API calls and fallback to localStorage when the API is unavailable.

## API Endpoints

### 1. Insert Job
- **Endpoint**: `POST /auth/api/insertJob`
- **Authentication**: Required (JWT Bearer token)
- **Purpose**: Create a new job posting

### 2. Get Job List
- **Endpoint**: `POST /auth/api/getJoblist`
- **Authentication**: Required (JWT Bearer token)
- **Purpose**: Retrieve jobs for a specific recruiter

### 3. Update Job
- **Endpoint**: `POST /auth/api/updateJob`
- **Authentication**: Required (JWT Bearer token)
- **Purpose**: Update an existing job posting

## Job Data Structure

```javascript
{
  title: "Job Title",
  description: "Job description",
  requirements: ["Requirement 1", "Requirement 2"],
  location: "Job location",
  type: "full-time|part-time|contract|internship",
  salary: {
    min: "300000",
    max: "500000",
    currency: "INR"
  },
  experience: "2-4 years",
  skills: ["React", "JavaScript", "TypeScript"],
  benefits: ["Health insurance", "Flexible hours"],
  deadline: "2024-12-31",
  recruiterId: "user-id",
  company: "Company Name",
  status: "active|paused|closed",
  postedAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
}
```

## Authentication

The frontend automatically includes the JWT token from localStorage in the Authorization header:
- Checks for `jwtToken` or `X-AUTH-TOKEN` in localStorage
- Sends as `Bearer {token}` in Authorization header

## Error Handling

1. **API Unavailable**: Falls back to localStorage
2. **Authentication Failed**: Shows error message
3. **Network Errors**: Displays user-friendly error messages
4. **Validation Errors**: Shows specific error details

## Setup Instructions

### 1. Backend Setup
Ensure the job-portal backend is running:
```bash
cd job-portal
npm install
npm run start-build
```

### 2. Frontend Setup
The frontend is already configured to connect to `http://localhost:8080/auth/api`

### 3. Environment Variables
Make sure these environment variables are set in the backend:
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET_KEY` - JWT signing secret
- `DEBUG` - Set to "1" for debug mode

## Usage

1. **Login as Recruiter**: User must be logged in with recruiter role
2. **Navigate to Dashboard**: Access the RecruiterDashboard component
3. **Post Job**: Click "Post New Job" button
4. **Fill Form**: Complete the job posting form
5. **Submit**: Click "Publish Job Posting"

## Features

- ✅ **Real-time API Integration**: Posts jobs to backend database
- ✅ **Fallback Support**: Uses localStorage if API is unavailable
- ✅ **Loading States**: Shows loading spinner during submission
- ✅ **Error Handling**: Displays meaningful error messages
- ✅ **Form Validation**: Validates required fields
- ✅ **Job Management**: Edit, update, and delete jobs
- ✅ **Search & Filter**: Search jobs by title/location, filter by status

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend has CORS configured
2. **Authentication Errors**: Check JWT token in localStorage
3. **MongoDB Connection**: Verify MongoDB is running and accessible
4. **Port Conflicts**: Ensure port 8080 is available

### Debug Mode

Enable debug mode by setting `DEBUG=1` in backend environment variables to see detailed error logs.

## API Response Format

```javascript
{
  statusCode: 200,
  module: "JOB-PORTAL",
  operation: "INSERT-JOB-DATA",
  message: "Success",
  data: { /* job data */ }
}
```
