# Job Posting Debug Guide

## Current Issue
Jobs are not being stored when posted through the RecruiterDashboard.

## Debugging Steps

### 1. Check Authentication
```javascript
// In browser console, check if user is logged in
console.log('Auth Token:', localStorage.getItem('authToken'));
console.log('Current User:', localStorage.getItem('currentUser'));
```

### 2. Test API Connection
- Click "Test API" button in RecruiterDashboard
- Should show "API Connection: OK"

### 3. Test Job Insertion
- Click "Test Job Insert" button in RecruiterDashboard
- Check browser console for detailed logs
- Should show success or specific error

### 4. Check Backend Logs
- Look at the backend console for any error messages
- Should see logs like:
  - "📝 Inserting job with data: ..."
  - "✅ Job inserted successfully: ..."

### 5. Check MongoDB
- Verify MongoDB is running and accessible
- Check if 'job' collection exists
- Verify data is being inserted

## Common Issues & Solutions

### Issue 1: No Authentication Token
**Symptoms**: "No authentication token found" error
**Solution**: 
1. Logout and login again
2. Check if login response includes JWT token
3. Verify token is stored in localStorage

### Issue 2: API Connection Failed
**Symptoms**: "API Connection: Failed" 
**Solution**:
1. Ensure backend is running on port 8080
2. Check if backend server is accessible
3. Verify CORS configuration

### Issue 3: Job Data Structure Mismatch
**Symptoms**: Backend errors about missing fields
**Solution**:
1. Check job data structure in console logs
2. Ensure all required fields are present
3. Verify data types match backend expectations

### Issue 4: MongoDB Connection Issues
**Symptoms**: Backend errors about database connection
**Solution**:
1. Ensure MongoDB is running
2. Check MongoDB connection string
3. Verify database permissions

## Debug Commands

### Test Backend API
```bash
# Test basic connectivity
curl http://localhost:8080/auth/api/testApi

# Test job insertion (requires auth token)
curl -X POST http://localhost:8080/auth/api/insertJob \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Job","description":"Test"}'
```

### Test MongoDB
```bash
cd job-portal
node test-db.js
```

### Check Backend Status
```bash
netstat -an | findstr :8080
```

## Expected Flow

1. **User fills job form** → Form data is prepared
2. **API call made** → POST to /auth/api/insertJob
3. **Backend validates** → Checks authentication and data
4. **MongoDB insert** → Job saved to database
5. **Response returned** → Success/error message
6. **Frontend updates** → Job list refreshed

## Debug Information Added

### Frontend Logging
- ✅ Detailed API request/response logging
- ✅ Authentication token validation
- ✅ Job data structure logging
- ✅ Error handling with fallback

### Backend Logging
- ✅ Job insertion logging
- ✅ MongoDB operation logging
- ✅ Error handling and debugging

### Test Functions
- ✅ API connection test
- ✅ Job insertion test
- ✅ Authentication validation

## Next Steps

1. **Test the integration** using the debug buttons
2. **Check browser console** for detailed logs
3. **Check backend console** for server logs
4. **Verify MongoDB** for data persistence
5. **Test actual job posting** with real data

If issues persist, please share:
- Browser console logs
- Backend server logs
- Error messages displayed
- Steps to reproduce the issue
