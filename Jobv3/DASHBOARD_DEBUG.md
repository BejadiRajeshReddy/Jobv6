# Dashboard Not Showing Jobs - Debug Guide

## Issue Description
Jobs are being stored in MongoDB successfully, but they're not appearing in the RecruiterDashboard.

## Root Cause Analysis

### 1. Response Structure Mismatch ✅ FIXED
**Problem**: Backend returns data in `response.result` but frontend was looking for `response.data`
**Solution**: Updated frontend to check `response.result` first

### 2. User ID Mismatch
**Problem**: The `recruiterId` in the job might not match the `user_id` being used to fetch jobs
**Solution**: Added debugging to check user IDs

### 3. Authentication Issues
**Problem**: JWT token might not be properly passed or decoded
**Solution**: Added token validation and debugging

## Debugging Steps

### Step 1: Check Authentication
1. Open browser console
2. Check if user is logged in:
   ```javascript
   console.log('Current User:', localStorage.getItem('currentUser'));
   console.log('Auth Token:', localStorage.getItem('authToken'));
   ```

### Step 2: Test API Connection
1. Click "Test API" button in dashboard
2. Should show "API Connection: OK"

### Step 3: Check All Jobs in MongoDB
1. Click "Check All Jobs" button
2. Check console for all jobs in database
3. Verify jobs exist and have correct `recruiterId`

### Step 4: Test Job Loading
1. Click "Refresh Jobs" button
2. Check console logs for:
   - Recruiter ID being used
   - API response structure
   - Jobs data being processed

### Step 5: Verify User ID Match
1. Check if the `recruiterId` in stored jobs matches the current user's ID
2. Look for logs like:
   ```
   🔄 Loading jobs for recruiter ID: [user-id]
   📥 API Response: [response-object]
   📋 Processed jobs data: [jobs-array]
   ```

## Common Issues & Solutions

### Issue 1: User ID Mismatch
**Symptoms**: Jobs exist in MongoDB but don't show in dashboard
**Debug**: 
1. Check "Check All Jobs" to see all jobs in database
2. Compare `recruiterId` in jobs with current user's ID
3. Verify user ID format (string vs number)

### Issue 2: Response Structure
**Symptoms**: API returns data but frontend shows empty list
**Debug**: 
1. Check console for "📥 API Response" log
2. Verify response has `result` field with job data
3. Check if response structure matches expected format

### Issue 3: Authentication Token
**Symptoms**: API calls fail with 401/403 errors
**Debug**:
1. Check if auth token exists in localStorage
2. Verify token is being sent in Authorization header
3. Check backend logs for token validation errors

## Debug Buttons Added

### 1. "Test API" 
- Tests basic API connectivity
- Shows if backend is accessible

### 2. "Test Job Insert"
- Creates a test job with known data
- Helps verify job insertion works

### 3. "Refresh Jobs"
- Manually triggers job loading
- Shows detailed logs of the process

### 4. "Check All Jobs"
- Fetches all jobs from MongoDB
- Helps identify if jobs exist but aren't being fetched

## Expected Console Logs

### Successful Job Loading:
```
🔄 Loading jobs for recruiter ID: user123
📥 API Response: {status: 200, result: [...], message: "Success"}
📋 Processed jobs data: [{job1}, {job2}, ...]
```

### Failed Job Loading:
```
🔄 Loading jobs for recruiter ID: user123
❌ Error loading jobs: [error details]
🔄 Falling back to localStorage...
📋 Found jobs in localStorage: [...]
```

## Next Steps

1. **Use the debug buttons** to identify the specific issue
2. **Check console logs** for detailed error information
3. **Verify user ID consistency** between stored jobs and current user
4. **Test with a known user ID** to isolate the problem

## If Issues Persist

Please share:
- Console logs from all debug buttons
- Current user data from localStorage
- Backend server logs
- MongoDB query results
