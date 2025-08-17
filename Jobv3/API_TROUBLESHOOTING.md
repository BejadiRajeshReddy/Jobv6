# API Integration Troubleshooting Guide

## Current Issues Identified

### 1. Authentication Token Mismatch
**Problem**: Frontend stores token as `authToken` but API service looks for `jwtToken` or `X-AUTH-TOKEN`
**Solution**: ✅ Fixed - Updated API service to check for `authToken` as well

### 2. JWT Token Field Mismatch
**Problem**: JWT token generated with `userId` field but middleware looks for `decodedToken.userId`
**Solution**: ✅ Fixed - Updated middleware to check both `userId` and `email` fields

### 3. MongoDB Connection
**Status**: ✅ Working - Database connection test successful

## Step-by-Step Debugging

### Step 1: Check Backend Status
```bash
# Check if backend is running
netstat -an | findstr :8080

# Should show: TCP    0.0.0.0:8080           0.0.0.0:0              LISTENING
```

### Step 2: Test API Connection
1. Open the RecruiterDashboard
2. Click the "Test API" button
3. Check browser console for detailed logs

### Step 3: Check Authentication
1. Login as a recruiter
2. Open browser console
3. Check localStorage for tokens:
```javascript
console.log('Auth Token:', localStorage.getItem('authToken'));
console.log('Current User:', localStorage.getItem('currentUser'));
```

### Step 4: Test Job Submission
1. Fill out the job form
2. Submit the job
3. Check browser console for detailed error logs

## Common Error Messages & Solutions

### Error: "No authentication token found"
**Cause**: User not logged in or token not stored properly
**Solution**: 
1. Logout and login again
2. Check if login response includes `X-AUTH-TOKEN` header

### Error: "HTTP error! status: 401"
**Cause**: Invalid or expired JWT token
**Solution**:
1. Check if JWT_SECRET_KEY is set in backend
2. Verify token format in browser console
3. Try logging in again

### Error: "HTTP error! status: 500"
**Cause**: Backend server error
**Solution**:
1. Check backend console for error logs
2. Verify MongoDB connection
3. Check environment variables

### Error: "Failed to fetch"
**Cause**: Network connectivity issue
**Solution**:
1. Verify backend is running on port 8080
2. Check CORS configuration
3. Try the test API endpoint

## Environment Variables Required

### Backend (.env file)
```env
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB=jobportal
JWT_SECRET_KEY=your-secret-key-here
JWT_EXPIRY=24h
PORT=8080
ENV=development
DEBUG=1
```

### Frontend Configuration
- API Base URL: `http://localhost:8080/auth/api`
- Token Storage: `localStorage.getItem('authToken')`

## Testing Checklist

- [ ] Backend server running on port 8080
- [ ] MongoDB connection successful
- [ ] User can login and receive JWT token
- [ ] Token stored in localStorage as 'authToken'
- [ ] API test endpoint responds
- [ ] Job submission works with authentication
- [ ] Error handling shows meaningful messages

## Debug Commands

### Test MongoDB Connection
```bash
cd job-portal
node test-db.js
```

### Test API Endpoints
```bash
# Test basic connectivity
curl http://localhost:8080/auth/api/testApi

# Test job insertion (requires auth)
curl -X POST http://localhost:8080/auth/api/insertJob \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Job","description":"Test"}'
```

### Check Backend Logs
```bash
cd job-portal
npm run start-build
# Watch console for error messages
```

## Frontend Debug Information

The RecruiterDashboard now includes:
- ✅ Detailed console logging
- ✅ Authentication token validation
- ✅ API connection testing
- ✅ Error message display
- ✅ Fallback to localStorage

## Next Steps

1. **Test the integration** using the "Test API" button
2. **Check browser console** for detailed logs
3. **Verify authentication** by logging in as recruiter
4. **Submit a test job** and monitor the process
5. **Check backend logs** for any server-side errors

If issues persist, please share:
- Browser console logs
- Backend server logs
- Error messages displayed
- Steps to reproduce the issue
